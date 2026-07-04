const bcrypt = require('bcrypt'); // Make sure to use bcryptjs or bcrypt based on what you installed
const jwt = require('jsonwebtoken');
const pool = require('../config/db'); // Using the pg pool we created

// Helper function to auto-generate the Odoo India Employee ID
const generateEmployeeId = async (fullName) => {
    const year = new Date().getFullYear();
    
    // 1. Extract name initials (First 2 letters of first and last name)
    const nameParts = fullName.trim().toUpperCase().split(' ');
    
    // Pad with 'X' just in case a name is only 1 letter long
    const firstPart = nameParts[0].substring(0, 2).padEnd(2, 'X');
    
    // If they only have one name, use the first part twice, otherwise use the last name
    const lastPart = nameParts.length > 1 
        ? nameParts[nameParts.length - 1].substring(0, 2).padEnd(2, 'X') 
        : firstPart; 
        
    const nameCode = `${firstPart}${lastPart}`; 
    
    // 2. Query the DB to find the highest serial number for this specific year
    // We look for any ID that contains the current year
    const serialQuery = `
        SELECT employee_id 
        FROM users 
        WHERE employee_id LIKE $1 
        ORDER BY employee_id DESC 
        LIMIT 1
    `;
    const result = await pool.query(serialQuery, [`%${year}%`]);
    
    let nextSerialNumber = 1;
    
    // If we found an employee from this year, increment their serial number
    if (result.rows.length > 0) {
        const lastId = result.rows[0].employee_id; // e.g., OIMEJA20260001
        
        // Grab the last 4 characters and convert to an integer
        const lastSerial = parseInt(lastId.slice(-4), 10);
        if (!isNaN(lastSerial)) {
            nextSerialNumber = lastSerial + 1;
        }
    }
    
    // 3. Format the new serial number to always be 4 digits (e.g., "0002")
    const serialStr = nextSerialNumber.toString().padStart(4, '0');
    
    // Assemble the final ID string
    return `OI${nameCode}${year}${serialStr}`;
};


// SIGN UP
exports.register = async (req, res) => {
    try {
        // We no longer expect 'employeeId' from req.body!
        const { name, email, password , role} = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required." });
        }

        // Generate the dynamic ID using our new function
        const generatedId = await generateEmployeeId(name);

        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert into the users table
        // Insert into the users table (ADDED full_name)
        const insertQuery = `
            INSERT INTO users (employee_id, email, password_hash, role, full_name)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, employee_id, email, role, full_name;
        `;
        
        // Pass the 'name' from req.body into the 5th placeholder
        const values = [generatedId, email, hashedPassword, role, name];
        const result = await pool.query(insertQuery, values);
        
        const newUser = result.rows[0];

        const token = jwt.sign(
            { id: newUser.id, role: newUser.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '6h' }
        );

        res.status(201).json({ 
            success:true,
            token : token,
            message: "Employee registered successfully!", 
            user: newUser 
        });

    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// SIGN IN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user in the database
        const findUserQuery = `SELECT * FROM users WHERE email = $1`;
        const result = await pool.query(findUserQuery, [email]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Employee not found" });
        }

        const user = result.rows[0];

        // 2. Check Password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 3. Generate Token
        const token = jwt.sign(
            { id: user.id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '6h' } // Matched expiration time with registration
        );

        // 4. Return the standardized response
        res.status(200).json({ 
            success: true,
            token: token, 
            user: { 
                id: user.id,
                email: user.email, 
                role: user.role,
                employee_id: user.employee_id ,
                full_name: user.full_name
            } 
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// CHECK IN
exports.checkIn = async (req, res) => {
    const { userId } = req.user; // Get this from your JWT token middleware
    const today = new Date().toISOString().split('T')[0];

    try {
        const query = `
            INSERT INTO attendance (user_id, date, check_in, status)
            VALUES ($1, $2, CURRENT_TIME, 'present')
            ON CONFLICT (user_id, date) DO NOTHING
            RETURNING *;
        `;
        const result = await pool.query(query, [userId, today]);
        
        if (result.rows.length === 0) return res.status(400).json({ message: "Already checked in today!" });
        res.status(201).json({ message: "Checked in successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CHECK OUT
exports.checkOut = async (req, res) => {
    const { userId } = req.user;
    const today = new Date().toISOString().split('T')[0];

    try {
        const query = `
            UPDATE attendance 
            SET check_out = CURRENT_TIME 
            WHERE user_id = $1 AND date = $2
            RETURNING *;
        `;
        const result = await pool.query(query, [userId, today]);
        
        if (result.rows.length === 0) return res.status(404).json({ message: "No check-in record found for today." });
        res.status(200).json({ message: "Checked out successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
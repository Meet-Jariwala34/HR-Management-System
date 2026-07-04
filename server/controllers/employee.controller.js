const pool = require('../config/db');

// GET ALL EMPLOYEES
exports.getAllEmployees = async (req, res) => {
    try {
        // Fetch everyone, but NEVER send back the password_hash!
        const query = `
            SELECT id, employee_id, email, role, full_name 
            FROM users 
            ORDER BY employee_id ASC
        `;
        const result = await pool.query(query);
        
        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).json({ error: error.message });
    }
};
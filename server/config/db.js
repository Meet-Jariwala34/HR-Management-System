// server/db.js
const { Pool } = require('pg');

const pool = new Pool({
    // This will use the exact same DATABASE_URL we fixed earlier
    connectionString: process.env.DATABASE_URL,
});

// Test the connection instantly
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.error('Database connection failed:', err.stack);
    } else {
        console.log('✅ Connected to PostgreSQL database at:', res.rows[0].now);
    }
});

module.exports = pool;
const { Pool } = require('pg');

const url = process.env.DATABASE_URL || 'postgresql://postgres:secret@127.0.0.1:5433/linkpulse';
console.log('Testing connection to:', url);

const pool = new Pool({ connectionString: url });

pool.query('SELECT 1', (err, res) => {
  if (err) {
    console.error('Connection failed:', err.message);
  } else {
    console.log('Connection successful!', res.rows);
  }
  pool.end();
});

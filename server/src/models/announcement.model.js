const pool = require('../config/db');

async function getAllAnnouncements() {
  const [rows] = await pool.query(
    'SELECT * FROM announcements ORDER BY created_at DESC'
  );
  return rows;
}

async function createAnnouncement(title, message) {
  const [result] = await pool.query(
    'INSERT INTO announcements (title, message) VALUES (?, ?)',
    [title, message]
  );
  const [rows] = await pool.query(
    'SELECT * FROM announcements WHERE id = ?',
    [result.insertId]
  );
  return rows[0];
}

module.exports = { getAllAnnouncements, createAnnouncement };
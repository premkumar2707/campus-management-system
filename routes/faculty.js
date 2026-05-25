const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT f.*, d.dept_name 
      FROM faculty f 
      LEFT JOIN departments d ON f.dept_id = d.dept_id
      ORDER BY f.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT f.*, d.dept_name FROM faculty f 
      LEFT JOIN departments d ON f.dept_id = d.dept_id
      WHERE f.faculty_id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Faculty not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { faculty_name, email, phone, dept_id, designation, joining_date } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO faculty (faculty_name, email, phone, dept_id, designation, joining_date) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [faculty_name, email, phone, dept_id, designation, joining_date]
    );
    res.json({ message: 'Faculty added successfully', id: result.insertId });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { faculty_name, email, phone, dept_id, designation, joining_date } = req.body;
  try {
    await db.query(
      `UPDATE faculty SET faculty_name=?, email=?, phone=?, dept_id=?, designation=?, joining_date=? 
       WHERE faculty_id=?`,
      [faculty_name, email, phone, dept_id, designation, joining_date, req.params.id]
    );
    res.json({ message: 'Faculty updated successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM faculty WHERE faculty_id = ?', [req.params.id]);
    res.json({ message: 'Faculty deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

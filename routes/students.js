const router = require('express').Router();
const db = require('../db/connection');

// GET all students
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, d.dept_name 
      FROM students s 
      LEFT JOIN departments d ON s.dept_id = d.dept_id
      ORDER BY s.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET single student
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT s.*, d.dept_name 
      FROM students s 
      LEFT JOIN departments d ON s.dept_id = d.dept_id
      WHERE s.student_id = ?`, [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Student not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST create student
router.post('/', async (req, res) => {
  const { student_name, email, phone, dept_id, roll_number, semester, dob, gender } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO students (student_name, email, phone, dept_id, roll_number, semester, dob, gender) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [student_name, email, phone, dept_id, roll_number, semester, dob, gender]
    );
    res.json({ message: 'Student added successfully', id: result.insertId });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT update student
router.put('/:id', async (req, res) => {
  const { student_name, email, phone, dept_id, roll_number, semester, dob, gender } = req.body;
  try {
    await db.query(
      `UPDATE students SET student_name=?, email=?, phone=?, dept_id=?, 
       roll_number=?, semester=?, dob=?, gender=? WHERE student_id=?`,
      [student_name, email, phone, dept_id, roll_number, semester, dob, gender, req.params.id]
    );
    res.json({ message: 'Student updated successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM students WHERE student_id = ?', [req.params.id]);
    res.json({ message: 'Student deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

// courses.js
const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT c.*, d.dept_name, f.faculty_name 
      FROM courses c 
      LEFT JOIN departments d ON c.dept_id = d.dept_id
      LEFT JOIN faculty f ON c.faculty_id = f.faculty_id
      ORDER BY c.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { course_name, course_code, dept_id, faculty_id, credits, semester } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO courses (course_name, course_code, dept_id, faculty_id, credits, semester) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [course_name, course_code, dept_id, faculty_id, credits, semester]
    );
    res.json({ message: 'Course added successfully', id: result.insertId });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { course_name, course_code, dept_id, faculty_id, credits, semester } = req.body;
  try {
    await db.query(
      `UPDATE courses SET course_name=?, course_code=?, dept_id=?, faculty_id=?, credits=?, semester=? 
       WHERE course_id=?`,
      [course_name, course_code, dept_id, faculty_id, credits, semester, req.params.id]
    );
    res.json({ message: 'Course updated successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM courses WHERE course_id = ?', [req.params.id]);
    res.json({ message: 'Course deleted successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

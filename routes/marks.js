const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT m.*, s.student_name, s.roll_number, c.course_name, c.course_code,
        ROUND(m.marks_obtained * 100 / m.max_marks, 1) as percentage
      FROM marks m
      LEFT JOIN students s ON m.student_id = s.student_id
      LEFT JOIN courses c ON m.course_id = c.course_id
      ORDER BY s.student_name, c.course_name
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Grade summary per student
router.get('/summary', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        s.student_name, s.roll_number,
        c.course_name, c.course_code,
        AVG(m.marks_obtained) as avg_marks,
        MAX(m.marks_obtained) as highest,
        MIN(m.marks_obtained) as lowest,
        CASE 
          WHEN AVG(m.marks_obtained) >= 90 THEN 'O'
          WHEN AVG(m.marks_obtained) >= 80 THEN 'A+'
          WHEN AVG(m.marks_obtained) >= 70 THEN 'A'
          WHEN AVG(m.marks_obtained) >= 60 THEN 'B+'
          WHEN AVG(m.marks_obtained) >= 50 THEN 'B'
          ELSE 'F'
        END as grade
      FROM marks m
      JOIN students s ON m.student_id = s.student_id
      JOIN courses c ON m.course_id = c.course_id
      GROUP BY m.student_id, m.course_id
      ORDER BY s.student_name
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { student_id, course_id, exam_type, marks_obtained, max_marks } = req.body;
  try {
    await db.query(
      `INSERT INTO marks (student_id, course_id, exam_type, marks_obtained, max_marks) 
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE marks_obtained=?, max_marks=?`,
      [student_id, course_id, exam_type, marks_obtained, max_marks, marks_obtained, max_marks]
    );
    res.json({ message: 'Marks saved successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM marks WHERE mark_id = ?', [req.params.id]);
    res.json({ message: 'Marks deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

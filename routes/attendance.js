const router = require('express').Router();
const db = require('../db/connection');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.*, s.student_name, s.roll_number, c.course_name, c.course_code
      FROM attendance a
      LEFT JOIN students s ON a.student_id = s.student_id
      LEFT JOIN courses c ON a.course_id = c.course_id
      ORDER BY a.date DESC, a.created_at DESC
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Attendance summary per student per course
router.get('/summary', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        s.student_name, s.roll_number, c.course_name,
        COUNT(*) as total_classes,
        SUM(CASE WHEN a.status='Present' THEN 1 ELSE 0 END) as present,
        SUM(CASE WHEN a.status='Absent' THEN 1 ELSE 0 END) as absent,
        SUM(CASE WHEN a.status='Late' THEN 1 ELSE 0 END) as late,
        ROUND(SUM(CASE WHEN a.status='Present' THEN 1 ELSE 0 END)*100/COUNT(*),1) as percentage
      FROM attendance a
      JOIN students s ON a.student_id = s.student_id
      JOIN courses c ON a.course_id = c.course_id
      GROUP BY a.student_id, a.course_id
      ORDER BY s.student_name
    `);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { student_id, course_id, date, status } = req.body;
  try {
    await db.query(
      `INSERT INTO attendance (student_id, course_id, date, status) 
       VALUES (?, ?, ?, ?) 
       ON DUPLICATE KEY UPDATE status=?`,
      [student_id, course_id, date, status, status]
    );
    res.json({ message: 'Attendance recorded successfully' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM attendance WHERE attendance_id = ?', [req.params.id]);
    res.json({ message: 'Attendance deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

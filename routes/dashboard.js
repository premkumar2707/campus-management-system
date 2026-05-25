const router = require('express').Router();
const db = require('../db/connection');

router.get('/stats', async (req, res) => {
  try {
    const [
      [[{ students }]],
      [[{ faculty }]],
      [[{ courses }]],
      [[{ depts }]],
      [[{ avg_attendance }]],
      [[{ avg_marks }]],
      [deptStats],
      [recentStudents]
    ] = await Promise.all([
      db.query('SELECT COUNT(*) as students FROM students'),
      db.query('SELECT COUNT(*) as faculty FROM faculty'),
      db.query('SELECT COUNT(*) as courses FROM courses'),
      db.query('SELECT COUNT(*) as depts FROM departments'),
      db.query(`
        SELECT ROUND(AVG(pct),1) as avg_attendance FROM (
          SELECT ROUND(SUM(CASE WHEN status='Present' THEN 1 ELSE 0 END)*100/COUNT(*),1) as pct
          FROM attendance GROUP BY student_id, course_id
        ) t
      `),
      db.query('SELECT ROUND(AVG(marks_obtained),1) as avg_marks FROM marks'),
      db.query(`
        SELECT d.dept_name, d.dept_code, COUNT(s.student_id) as count
        FROM departments d
        LEFT JOIN students s ON d.dept_id = s.dept_id
        GROUP BY d.dept_id ORDER BY count DESC
      `),
      db.query(`
        SELECT s.student_name, s.roll_number, d.dept_name, s.created_at
        FROM students s LEFT JOIN departments d ON s.dept_id = d.dept_id
        ORDER BY s.created_at DESC LIMIT 5
      `)
    ]);

    res.json({
      counts: { students, faculty, courses, departments: depts },
      avg_attendance: avg_attendance || 0,
      avg_marks: avg_marks || 0,
      deptStats,
      recentStudents
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;

-- =============================================
-- ONLINE CAMPUS MANAGEMENT SYSTEM
-- Database Schema
-- =============================================

CREATE DATABASE IF NOT EXISTS campus_db;
USE campus_db;

-- Departments
CREATE TABLE IF NOT EXISTS departments (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL,
    dept_code VARCHAR(10) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Faculty
CREATE TABLE IF NOT EXISTS faculty (
    faculty_id INT AUTO_INCREMENT PRIMARY KEY,
    faculty_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    dept_id INT,
    designation VARCHAR(50),
    joining_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE SET NULL
);

-- Courses
CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    course_code VARCHAR(10) NOT NULL UNIQUE,
    dept_id INT,
    faculty_id INT,
    credits INT DEFAULT 3,
    semester INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE SET NULL,
    FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id) ON DELETE SET NULL
);

-- Students
CREATE TABLE IF NOT EXISTS students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    dept_id INT,
    roll_number VARCHAR(20) NOT NULL UNIQUE,
    semester INT,
    dob DATE,
    gender ENUM('Male','Female','Other'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE SET NULL,
    INDEX idx_created_at (created_at)
);

-- Attendance
CREATE TABLE IF NOT EXISTS attendance (
    attendance_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('Present','Absent','Late') DEFAULT 'Present',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (student_id, course_id, date),
    INDEX idx_date (date)
);

-- Marks
CREATE TABLE IF NOT EXISTS marks (
    mark_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    exam_type ENUM('Internal 1','Internal 2','Mid Sem','End Sem') NOT NULL,
    marks_obtained DECIMAL(5,2),
    max_marks DECIMAL(5,2) DEFAULT 100,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
    UNIQUE KEY unique_mark (student_id, course_id, exam_type)
);

-- =============================================
-- SAMPLE DATA
-- =============================================

INSERT INTO departments (dept_name, dept_code) VALUES
('Computer Science & Engineering', 'CSE'),
('Electronics & Communication', 'ECE'),
('Mechanical Engineering', 'MECH'),
('Civil Engineering', 'CIVIL'),
('Information Technology', 'IT');

INSERT INTO faculty (faculty_name, email, phone, dept_id, designation, joining_date) VALUES
('Dr. Rajesh Kumar', 'rajesh@campus.edu', '9876543210', 1, 'Professor', '2015-07-01'),
('Prof. Anita Sharma', 'anita@campus.edu', '9876543211', 1, 'Associate Professor', '2017-08-15'),
('Dr. Mohan Das', 'mohan@campus.edu', '9876543212', 2, 'Professor', '2014-06-01'),
('Prof. Priya Singh', 'priya@campus.edu', '9876543213', 3, 'Assistant Professor', '2019-07-01'),
('Dr. Suresh Patel', 'suresh@campus.edu', '9876543214', 5, 'Professor', '2016-01-15');

INSERT INTO courses (course_name, course_code, dept_id, faculty_id, credits, semester) VALUES
('Data Structures', 'CS301', 1, 1, 4, 3),
('Database Management Systems', 'CS302', 1, 2, 3, 3),
('Digital Electronics', 'EC201', 2, 3, 4, 2),
('Thermodynamics', 'ME301', 3, 4, 3, 3),
('Web Technologies', 'IT401', 5, 5, 3, 4);

INSERT INTO students (student_name, email, phone, dept_id, roll_number, semester, dob, gender) VALUES
('Arjun Reddy', 'arjun@student.edu', '9000000001', 1, 'CSE2021001', 3, '2003-05-15', 'Male'),
('Sneha Gupta', 'sneha@student.edu', '9000000002', 1, 'CSE2021002', 3, '2003-08-22', 'Female'),
('Karan Mehta', 'karan@student.edu', '9000000003', 1, 'CSE2021003', 3, '2003-02-10', 'Male'),
('Divya Nair', 'divya@student.edu', '9000000004', 2, 'ECE2021001', 3, '2003-11-30', 'Female'),
('Rahul Verma', 'rahul@student.edu', '9000000005', 5, 'IT2021001', 3, '2003-07-18', 'Male');

INSERT INTO attendance (student_id, course_id, date, status) VALUES
(1, 1, '2024-01-10', 'Present'), (1, 1, '2024-01-11', 'Present'), (1, 1, '2024-01-12', 'Absent'),
(2, 1, '2024-01-10', 'Present'), (2, 1, '2024-01-11', 'Late'),    (2, 1, '2024-01-12', 'Present'),
(3, 1, '2024-01-10', 'Absent'), (3, 1, '2024-01-11', 'Present'),  (3, 1, '2024-01-12', 'Present'),
(1, 2, '2024-01-10', 'Present'), (1, 2, '2024-01-11', 'Present'), (1, 2, '2024-01-12', 'Present'),
(2, 2, '2024-01-10', 'Present'), (2, 2, '2024-01-11', 'Absent'),  (2, 2, '2024-01-12', 'Present');

INSERT INTO marks (student_id, course_id, exam_type, marks_obtained, max_marks) VALUES
(1, 1, 'Internal 1', 85, 100), (1, 1, 'Internal 2', 78, 100), (1, 1, 'Mid Sem', 72, 100),
(2, 1, 'Internal 1', 90, 100), (2, 1, 'Internal 2', 88, 100), (2, 1, 'Mid Sem', 85, 100),
(3, 1, 'Internal 1', 65, 100), (3, 1, 'Internal 2', 70, 100), (3, 1, 'Mid Sem', 68, 100),
(1, 2, 'Internal 1', 92, 100), (1, 2, 'Internal 2', 88, 100), (1, 2, 'Mid Sem', 91, 100),
(2, 2, 'Internal 1', 76, 100), (2, 2, 'Internal 2', 80, 100), (2, 2, 'Mid Sem', 74, 100);

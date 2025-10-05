-- LUCT University Portal seed SQL (Sesotho names)
CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  password VARCHAR(255),
  role VARCHAR(50) DEFAULT 'student',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS students;
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255),
  email VARCHAR(255),
  faculty VARCHAR(255),
  year INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS lecturers;
CREATE TABLE lecturers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255),
  email VARCHAR(255),
  department VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS reports;
CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  date DATE,
  summary TEXT,
  author VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (full_name, email, password, role) VALUES
('Thabo Mokoena','thabo@luct.edu.ls','password','student'),
('Palesa Mahlatsi','palesa@luct.edu.ls','password','student'),
('Lehlohonolo Ramabitsa','lehlohonolo@luct.edu.ls','password','lecturer'),
('\'Masechaba Ndlela','masechaba@luct.edu.ls','password','admin');

INSERT INTO students (full_name, email, faculty, year) VALUES
('Thabo Mokoena','thabo@luct.edu.ls','Science',2),
('Palesa Mahlatsi','palesa@luct.edu.ls','Education',3),
('Tumelo Mokete','tumelo@luct.edu.ls','Business',1),
('Khotso Mokoena','khotso@luct.edu.ls','Engineering',4),
('Rethabile Mahlatsi','rethabile@luct.edu.ls','Health',2);

INSERT INTO lecturers (full_name, email, department) VALUES
('Lehlohonolo Ramabitsa','lehlohonolo@luct.edu.ls','Computer Science'),
('Nthabiseng Sekhonyana','nthabiseng@luct.edu.ls','Mathematics'),
('Lerato Mokhachane','lerato@luct.edu.ls','Education');

INSERT INTO reports (title, date, summary, author) VALUES
('Monthly Attendance','2025-09-01','Attendance report for September','Palesa Mahlatsi'),
('Exam Results Overview','2025-08-15','Summary of exam results','Lehlohonolo Ramabitsa'),
('Library Usage','2025-07-20','Monthly library usage stats','Lerato Mokhachane');

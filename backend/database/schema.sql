CREATE DATABASE IF NOT EXISTS student_management_fullstack
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE student_management_fullstack;
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_number VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(15),
  date_of_birth DATE,
  gender VARCHAR(20),
  address VARCHAR(500),
  department VARCHAR(100) NOT NULL,
  year INT NOT NULL CHECK (year BETWEEN 1 AND 4),
  section VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (name),
  INDEX idx_department (department),
  INDEX idx_year (year)
);

CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;
CREATE TABLE IF NOT EXISTS employees (
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 department VARCHAR(100) NOT NULL,
 `role` VARCHAR(100) NOT NULL,
 salary DECIMAL(12,2) NOT NULL,
 join_date DATE NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX idx_employee_name(name),
 INDEX idx_employee_department(department)
);
-- Optional demo records. Remove this INSERT if you do not want sample data.
INSERT INTO employees(name,department,`role`,salary,join_date) VALUES
('Aarav Sharma','Engineering','Frontend Developer',65000,'2024-04-15'),
('Diya Patel','Human Resources','HR Executive',52000,'2023-11-01'),
('Kabir Mehta','Finance','Accountant',58000,'2024-01-08');

USE UniversityDB;
GO

INSERT INTO Colleges (CollegeName, Address)
VALUES
('College of Engineering', 'North Campus, City Center'),
('College of Sciences', 'West Campus, Lake Road'),
('College of Arts and Humanities', 'Main Campus, Heritage Block');
GO

INSERT INTO CollegeContacts (CollegeID, ContactNumber)
VALUES
(1, '9876500001'),
(1, '9876500002'),
(2, '9876500011'),
(2, '9876500012'),
(3, '9876500021');
GO

INSERT INTO Departments (DepartmentName, ContactNumber, HeadOfDepartment, CollegeID)
VALUES
('Computer Science', '9001100001', 'Dr. Anita Sharma', 1),
('Mechanical Engineering', '9001100002', 'Dr. Rajiv Menon', 1),
('Mathematics', '9001100003', 'Dr. Kavita Rao', 2),
('Physics', '9001100004', 'Dr. Suraj Iyer', 2),
('History', '9001100005', 'Dr. Meera Das', 3);
GO

INSERT INTO Courses (CourseTitle, Year, DepartmentID)
VALUES
('Data Structures', 2, 1),
('Database Systems', 3, 1),
('Thermodynamics', 2, 2),
('Linear Algebra', 1, 3),
('Quantum Mechanics', 3, 4),
('Modern World History', 2, 5);
GO

INSERT INTO Faculties (Name, Designation, Qualification, Address, ContactNumber, CollegeID)
VALUES
('Prof. Vivek Nair', 'Professor', 'PhD Computer Science', 'Hill Street 10', '9012300001', 1),
('Dr. Pooja Verma', 'Associate Professor', 'PhD Mechanical Engg', 'Green Lane 2', '9012300002', 1),
('Prof. Asha Singh', 'Professor', 'PhD Mathematics', 'Maple Avenue 5', '9012300003', 2),
('Dr. Kiran Patel', 'Assistant Professor', 'PhD Physics', 'River Road 8', '9012300004', 2),
('Dr. Nisha Kapoor', 'Associate Professor', 'PhD History', 'Rose Park 12', '9012300005', 3);
GO

INSERT INTO Students (Name, Year, ContactNumber, Address, DepartmentID)
VALUES
('Aarav Malhotra', 2, '9123400011', 'Sunrise Apartments', 1),
('Isha Gupta', 3, '9123400012', 'Palm Residency', 1),
('Rohan Kulkarni', 2, '9123400013', 'Cedar Heights', 2),
('Sneha Reddy', 1, '9123400014', 'Ocean View', 3),
('Manav Joshi', 3, '9123400015', 'Blue Valley', 4),
('Priya Nanda', 2, '9123400016', 'Downtown Plaza', 5);
GO

INSERT INTO ProgressReports (StudentID, Year, Grade, Rank)
VALUES
(1, 1, 'A', 5),
(1, 2, 'A+', 3),
(2, 2, 'A', 6),
(2, 3, 'A+', 2),
(3, 1, 'B+', 11),
(3, 2, 'A', 7),
(4, 1, 'A', 9),
(5, 2, 'B', 15),
(5, 3, 'A', 8),
(6, 2, 'A+', 4);
GO

INSERT INTO FacultyCourseMappings (FacultyID, CourseNo)
VALUES
(1, 1001),
(1, 1002),
(2, 1003),
(3, 1004),
(4, 1005),
(5, 1006),
(3, 1002);
GO

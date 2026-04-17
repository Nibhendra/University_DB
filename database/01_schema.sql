CREATE DATABASE UniversityDB;
GO

USE UniversityDB;
GO

CREATE TABLE Colleges (
    CollegeID INT IDENTITY(1,1) PRIMARY KEY,
    CollegeName NVARCHAR(150) NOT NULL UNIQUE,
    Address NVARCHAR(250) NOT NULL
);
GO

CREATE TABLE CollegeContacts (
    ContactID INT IDENTITY(1,1) PRIMARY KEY,
    CollegeID INT NOT NULL,
    ContactNumber NVARCHAR(20) NOT NULL,
    CONSTRAINT FK_CollegeContacts_Colleges FOREIGN KEY (CollegeID)
        REFERENCES Colleges(CollegeID)
        ON DELETE CASCADE,
    CONSTRAINT UQ_CollegeContact UNIQUE (CollegeID, ContactNumber)
);
GO

CREATE TABLE Departments (
    DepartmentID INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentName NVARCHAR(150) NOT NULL,
    ContactNumber NVARCHAR(20) NOT NULL,
    HeadOfDepartment NVARCHAR(120) NOT NULL,
    CollegeID INT NOT NULL,
    CONSTRAINT FK_Departments_Colleges FOREIGN KEY (CollegeID)
        REFERENCES Colleges(CollegeID)
        ON DELETE CASCADE,
    CONSTRAINT UQ_Department_College UNIQUE (DepartmentName, CollegeID)
);
GO

CREATE TABLE Courses (
    CourseNo INT IDENTITY(1001,1) PRIMARY KEY,
    CourseTitle NVARCHAR(180) NOT NULL,
    [Year] INT NOT NULL CHECK ([Year] BETWEEN 1 AND 8),
    DepartmentID INT NOT NULL,
    CONSTRAINT FK_Courses_Departments FOREIGN KEY (DepartmentID)
        REFERENCES Departments(DepartmentID)
        ON DELETE CASCADE
);
GO

CREATE TABLE Faculties (
    FacultyID INT IDENTITY(1,1) PRIMARY KEY,
    [Name] NVARCHAR(120) NOT NULL,
    Designation NVARCHAR(80) NOT NULL,
    Qualification NVARCHAR(120) NOT NULL,
    Address NVARCHAR(250) NOT NULL,
    ContactNumber NVARCHAR(20) NOT NULL,
    CollegeID INT NOT NULL,
    CONSTRAINT FK_Faculties_Colleges FOREIGN KEY (CollegeID)
        REFERENCES Colleges(CollegeID)
        ON DELETE CASCADE
);
GO

CREATE TABLE Students (
    StudentID INT IDENTITY(1,1) PRIMARY KEY,
    [Name] NVARCHAR(120) NOT NULL,
    [Year] INT NOT NULL CHECK ([Year] BETWEEN 1 AND 8),
    ContactNumber NVARCHAR(20) NOT NULL,
    Address NVARCHAR(250) NOT NULL,
    DepartmentID INT NOT NULL,
    CONSTRAINT FK_Students_Departments FOREIGN KEY (DepartmentID)
        REFERENCES Departments(DepartmentID)
        ON DELETE CASCADE
);
GO

CREATE TABLE ProgressReports (
    ReportID INT IDENTITY(1,1) PRIMARY KEY,
    StudentID INT NOT NULL,
    [Year] INT NOT NULL CHECK ([Year] BETWEEN 1 AND 8),
    Grade NVARCHAR(5) NOT NULL,
    [Rank] INT NOT NULL CHECK ([Rank] > 0),
    CONSTRAINT FK_ProgressReports_Students FOREIGN KEY (StudentID)
        REFERENCES Students(StudentID)
        ON DELETE CASCADE,
    CONSTRAINT UQ_Student_Year UNIQUE (StudentID, [Year])
);
GO

CREATE TABLE FacultyCourseMappings (
    FacultyID INT NOT NULL,
    CourseNo INT NOT NULL,
    PRIMARY KEY (FacultyID, CourseNo),
    CONSTRAINT FK_FacultyCourseMappings_Faculties FOREIGN KEY (FacultyID)
        REFERENCES Faculties(FacultyID)
        ON DELETE CASCADE,
    CONSTRAINT FK_FacultyCourseMappings_Courses FOREIGN KEY (CourseNo)
        REFERENCES Courses(CourseNo)
);
GO

CREATE INDEX IX_Departments_CollegeID ON Departments(CollegeID);
CREATE INDEX IX_Courses_DepartmentID ON Courses(DepartmentID);
CREATE INDEX IX_Faculties_CollegeID ON Faculties(CollegeID);
CREATE INDEX IX_Students_DepartmentID ON Students(DepartmentID);
CREATE INDEX IX_ProgressReports_StudentID ON ProgressReports(StudentID);
GO

CREATE VIEW vw_StudentProgress AS
SELECT
    s.StudentID,
    s.Name AS StudentName,
    s.Year AS CurrentYear,
    d.DepartmentName,
    c.CollegeName,
    pr.ReportID,
    pr.Year AS ReportYear,
    pr.Grade,
    pr.Rank
FROM Students s
JOIN Departments d ON s.DepartmentID = d.DepartmentID
JOIN Colleges c ON d.CollegeID = c.CollegeID
LEFT JOIN ProgressReports pr ON s.StudentID = pr.StudentID;
GO

CREATE VIEW vw_FacultyTeachingLoad AS
SELECT
    f.FacultyID,
    f.Name AS FacultyName,
    f.Designation,
    col.CollegeName,
    crs.CourseNo,
    crs.CourseTitle,
    dep.DepartmentName
FROM FacultyCourseMappings fmap
JOIN Faculties f ON fmap.FacultyID = f.FacultyID
JOIN Courses crs ON fmap.CourseNo = crs.CourseNo
JOIN Departments dep ON crs.DepartmentID = dep.DepartmentID
JOIN Colleges col ON dep.CollegeID = col.CollegeID;
GO

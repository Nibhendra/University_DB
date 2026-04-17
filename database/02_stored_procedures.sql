USE UniversityDB;
GO

/* Colleges */
CREATE OR ALTER PROCEDURE sp_GetColleges
AS
BEGIN
    SET NOCOUNT ON;
    SELECT CollegeID, CollegeName, Address FROM Colleges ORDER BY CollegeName;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetCollegeById
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT CollegeID, CollegeName, Address FROM Colleges WHERE CollegeID = @CollegeID;
    SELECT ContactID, CollegeID, ContactNumber FROM CollegeContacts WHERE CollegeID = @CollegeID ORDER BY ContactID;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateCollege
    @CollegeName NVARCHAR(150),
    @Address NVARCHAR(250)
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Colleges (CollegeName, Address)
    VALUES (@CollegeName, @Address);

    SELECT SCOPE_IDENTITY() AS NewCollegeID;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateCollege
    @CollegeID INT,
    @CollegeName NVARCHAR(150),
    @Address NVARCHAR(250)
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Colleges
    SET CollegeName = @CollegeName,
        Address = @Address
    WHERE CollegeID = @CollegeID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteCollege
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Colleges WHERE CollegeID = @CollegeID;
END;
GO

/* College Contacts */
CREATE OR ALTER PROCEDURE sp_GetCollegeContacts
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT ContactID, CollegeID, ContactNumber
    FROM CollegeContacts
    WHERE CollegeID = @CollegeID
    ORDER BY ContactID;
END;
GO

CREATE OR ALTER PROCEDURE sp_AddCollegeContact
    @CollegeID INT,
    @ContactNumber NVARCHAR(20)
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO CollegeContacts (CollegeID, ContactNumber)
    VALUES (@CollegeID, @ContactNumber);

    SELECT SCOPE_IDENTITY() AS NewContactID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteCollegeContact
    @ContactID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM CollegeContacts WHERE ContactID = @ContactID;
END;
GO

/* Departments */
CREATE OR ALTER PROCEDURE sp_GetDepartments
AS
BEGIN
    SET NOCOUNT ON;
    SELECT d.DepartmentID, d.DepartmentName, d.ContactNumber, d.HeadOfDepartment, d.CollegeID, c.CollegeName
    FROM Departments d
    JOIN Colleges c ON d.CollegeID = c.CollegeID
    ORDER BY d.DepartmentName;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetDepartmentById
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT DepartmentID, DepartmentName, ContactNumber, HeadOfDepartment, CollegeID
    FROM Departments
    WHERE DepartmentID = @DepartmentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateDepartment
    @DepartmentName NVARCHAR(150),
    @ContactNumber NVARCHAR(20),
    @HeadOfDepartment NVARCHAR(120),
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Departments (DepartmentName, ContactNumber, HeadOfDepartment, CollegeID)
    VALUES (@DepartmentName, @ContactNumber, @HeadOfDepartment, @CollegeID);

    SELECT SCOPE_IDENTITY() AS NewDepartmentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateDepartment
    @DepartmentID INT,
    @DepartmentName NVARCHAR(150),
    @ContactNumber NVARCHAR(20),
    @HeadOfDepartment NVARCHAR(120),
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Departments
    SET DepartmentName = @DepartmentName,
        ContactNumber = @ContactNumber,
        HeadOfDepartment = @HeadOfDepartment,
        CollegeID = @CollegeID
    WHERE DepartmentID = @DepartmentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteDepartment
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Departments WHERE DepartmentID = @DepartmentID;
END;
GO

/* Courses */
CREATE OR ALTER PROCEDURE sp_GetCourses
AS
BEGIN
    SET NOCOUNT ON;
    SELECT crs.CourseNo, crs.CourseTitle, crs.Year, crs.DepartmentID, dep.DepartmentName
    FROM Courses crs
    JOIN Departments dep ON crs.DepartmentID = dep.DepartmentID
    ORDER BY crs.CourseNo;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetCourseById
    @CourseNo INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT CourseNo, CourseTitle, Year, DepartmentID
    FROM Courses
    WHERE CourseNo = @CourseNo;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateCourse
    @CourseTitle NVARCHAR(180),
    @Year INT,
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Courses (CourseTitle, Year, DepartmentID)
    VALUES (@CourseTitle, @Year, @DepartmentID);

    SELECT SCOPE_IDENTITY() AS NewCourseNo;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateCourse
    @CourseNo INT,
    @CourseTitle NVARCHAR(180),
    @Year INT,
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Courses
    SET CourseTitle = @CourseTitle,
        Year = @Year,
        DepartmentID = @DepartmentID
    WHERE CourseNo = @CourseNo;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteCourse
    @CourseNo INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Courses WHERE CourseNo = @CourseNo;
END;
GO

/* Faculties */
CREATE OR ALTER PROCEDURE sp_GetFaculties
AS
BEGIN
    SET NOCOUNT ON;
    SELECT f.FacultyID, f.Name, f.Designation, f.Qualification, f.Address, f.ContactNumber, f.CollegeID, c.CollegeName
    FROM Faculties f
    JOIN Colleges c ON f.CollegeID = c.CollegeID
    ORDER BY f.Name;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetFacultyById
    @FacultyID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT FacultyID, Name, Designation, Qualification, Address, ContactNumber, CollegeID
    FROM Faculties
    WHERE FacultyID = @FacultyID;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateFaculty
    @Name NVARCHAR(120),
    @Designation NVARCHAR(80),
    @Qualification NVARCHAR(120),
    @Address NVARCHAR(250),
    @ContactNumber NVARCHAR(20),
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Faculties (Name, Designation, Qualification, Address, ContactNumber, CollegeID)
    VALUES (@Name, @Designation, @Qualification, @Address, @ContactNumber, @CollegeID);

    SELECT SCOPE_IDENTITY() AS NewFacultyID;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateFaculty
    @FacultyID INT,
    @Name NVARCHAR(120),
    @Designation NVARCHAR(80),
    @Qualification NVARCHAR(120),
    @Address NVARCHAR(250),
    @ContactNumber NVARCHAR(20),
    @CollegeID INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Faculties
    SET Name = @Name,
        Designation = @Designation,
        Qualification = @Qualification,
        Address = @Address,
        ContactNumber = @ContactNumber,
        CollegeID = @CollegeID
    WHERE FacultyID = @FacultyID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteFaculty
    @FacultyID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Faculties WHERE FacultyID = @FacultyID;
END;
GO

/* Students */
CREATE OR ALTER PROCEDURE sp_GetStudents
AS
BEGIN
    SET NOCOUNT ON;
    SELECT s.StudentID, s.Name, s.Year, s.ContactNumber, s.Address, s.DepartmentID, d.DepartmentName
    FROM Students s
    JOIN Departments d ON s.DepartmentID = d.DepartmentID
    ORDER BY s.Name;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetStudentById
    @StudentID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT StudentID, Name, Year, ContactNumber, Address, DepartmentID
    FROM Students
    WHERE StudentID = @StudentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateStudent
    @Name NVARCHAR(120),
    @Year INT,
    @ContactNumber NVARCHAR(20),
    @Address NVARCHAR(250),
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Students (Name, Year, ContactNumber, Address, DepartmentID)
    VALUES (@Name, @Year, @ContactNumber, @Address, @DepartmentID);

    SELECT SCOPE_IDENTITY() AS NewStudentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateStudent
    @StudentID INT,
    @Name NVARCHAR(120),
    @Year INT,
    @ContactNumber NVARCHAR(20),
    @Address NVARCHAR(250),
    @DepartmentID INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE Students
    SET Name = @Name,
        Year = @Year,
        ContactNumber = @ContactNumber,
        Address = @Address,
        DepartmentID = @DepartmentID
    WHERE StudentID = @StudentID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteStudent
    @StudentID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM Students WHERE StudentID = @StudentID;
END;
GO

/* Progress Reports */
CREATE OR ALTER PROCEDURE sp_GetProgressReports
AS
BEGIN
    SET NOCOUNT ON;
    SELECT pr.ReportID, pr.StudentID, s.Name AS StudentName, pr.Year, pr.Grade, pr.Rank
    FROM ProgressReports pr
    JOIN Students s ON pr.StudentID = s.StudentID
    ORDER BY pr.Year DESC, pr.Rank ASC;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetProgressReportById
    @ReportID INT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT ReportID, StudentID, Year, Grade, Rank
    FROM ProgressReports
    WHERE ReportID = @ReportID;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateProgressReport
    @StudentID INT,
    @Year INT,
    @Grade NVARCHAR(5),
    @Rank INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO ProgressReports (StudentID, Year, Grade, Rank)
    VALUES (@StudentID, @Year, @Grade, @Rank);

    SELECT SCOPE_IDENTITY() AS NewReportID;
END;
GO

CREATE OR ALTER PROCEDURE sp_UpdateProgressReport
    @ReportID INT,
    @StudentID INT,
    @Year INT,
    @Grade NVARCHAR(5),
    @Rank INT
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE ProgressReports
    SET StudentID = @StudentID,
        Year = @Year,
        Grade = @Grade,
        Rank = @Rank
    WHERE ReportID = @ReportID;
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteProgressReport
    @ReportID INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM ProgressReports WHERE ReportID = @ReportID;
END;
GO

/* Faculty Course Mapping */
CREATE OR ALTER PROCEDURE sp_GetFacultyCourseMappings
AS
BEGIN
    SET NOCOUNT ON;
    SELECT fmap.FacultyID, f.Name AS FacultyName, fmap.CourseNo, c.CourseTitle
    FROM FacultyCourseMappings fmap
    JOIN Faculties f ON fmap.FacultyID = f.FacultyID
    JOIN Courses c ON fmap.CourseNo = c.CourseNo
    ORDER BY f.Name, c.CourseTitle;
END;
GO

CREATE OR ALTER PROCEDURE sp_CreateFacultyCourseMapping
    @FacultyID INT,
    @CourseNo INT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO FacultyCourseMappings (FacultyID, CourseNo)
    VALUES (@FacultyID, @CourseNo);
END;
GO

CREATE OR ALTER PROCEDURE sp_DeleteFacultyCourseMapping
    @FacultyID INT,
    @CourseNo INT
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM FacultyCourseMappings
    WHERE FacultyID = @FacultyID AND CourseNo = @CourseNo;
END;
GO

/* Report Procedures with SQL joins */
CREATE OR ALTER PROCEDURE sp_GetStudentProgressReportPage
AS
BEGIN
    SET NOCOUNT ON;
    SELECT * FROM vw_StudentProgress ORDER BY StudentID, ReportYear;
END;
GO

CREATE OR ALTER PROCEDURE sp_GetFacultyTeachingLoadPage
AS
BEGIN
    SET NOCOUNT ON;
    SELECT * FROM vw_FacultyTeachingLoad ORDER BY FacultyName, CourseNo;
END;
GO

# University Management Website (React + Express + SQL Server)

🌐 **Live Demo (Frontend Only):** [https://university-db-lklb.vercel.app/](https://university-db-lklb.vercel.app/)  
> *Note: The backend runs locally for testing purposes. Please follow the instructions below to run the API locally to connect with the frontend.*

A full-stack University Management system that manages:

- Colleges (with multiple contact numbers)
- Departments
- Courses
- Faculties
- Students
- Student Progress Reports
- Faculty-Course Mapping (many-to-many)

Tech stack:

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express.js (MVC)
- Database: Microsoft SQL Server (SSMS 2022)
- SQL Driver: mssql
- API Testing: Postman

## Folder Structure

```text
DBM_Uni/
  database/
    01_schema.sql
    02_stored_procedures.sql
    03_seed_data.sql
  backend/
    .env.example
    package.json
    src/
      config/
      controllers/
      middlewares/
      models/
      routes/
      utils/
      server.js
  frontend/
    package.json
    vite.config.js
    tailwind.config.js
    postcss.config.js
    index.html
    src/
      api/
      components/
      pages/
      styles/
      App.jsx
      main.jsx
  postman/
    UniversityDBM.postman_collection.json
  README.md
```

## Database Setup (SSMS 2022)

1. Open SSMS and connect to your SQL Server instance.
2. Run scripts in this exact order:
   1. database/01_schema.sql
   2. database/02_stored_procedures.sql
   3. database/03_seed_data.sql
3. Confirm database and seed data:

```sql
USE UniversityDB;
GO
SELECT * FROM Colleges;
SELECT * FROM Departments;
SELECT * FROM Courses;
SELECT * FROM Faculties;
SELECT * FROM Students;
SELECT * FROM ProgressReports;
SELECT * FROM FacultyCourseMappings;
```

## Backend Setup

1. Open terminal in backend folder:

```powershell
cd backend
npm install
```

2. Create environment file:

```powershell
copy .env.example .env
```

3. Update backend/.env values:

```env
PORT=5000
DB_USER=your_username
DB_PASSWORD=your_password
DB_SERVER=localhost
DB_DATABASE=UniversityDB
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true
```

4. Start backend server:

```powershell
npm run dev
```

Backend API base URL:

- http://localhost:5000/api

## Frontend Setup

1. Open new terminal in frontend folder:

```powershell
cd frontend
npm install
```

2. Optional: set API base URL with .env file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

3. Start frontend app:

```powershell
npm run dev
```

Frontend URL:

- http://localhost:5173

## API Endpoints

### Colleges

- GET /api/colleges
- GET /api/colleges/:id
- POST /api/colleges
- PUT /api/colleges/:id
- DELETE /api/colleges/:id

### College Contacts

- GET /api/college-contacts/:collegeId
- POST /api/college-contacts
- DELETE /api/college-contacts/:contactId

### Departments

- GET /api/departments
- GET /api/departments/:id
- POST /api/departments
- PUT /api/departments/:id
- DELETE /api/departments/:id

### Courses

- GET /api/courses
- GET /api/courses/:id
- POST /api/courses
- PUT /api/courses/:id
- DELETE /api/courses/:id

### Faculties

- GET /api/faculties
- GET /api/faculties/:id
- POST /api/faculties
- PUT /api/faculties/:id
- DELETE /api/faculties/:id

### Students

- GET /api/students
- GET /api/students/:id
- POST /api/students
- PUT /api/students/:id
- DELETE /api/students/:id

### Progress Reports

- GET /api/progress-reports
- GET /api/progress-reports/:id
- POST /api/progress-reports
- PUT /api/progress-reports/:id
- DELETE /api/progress-reports/:id

### Faculty-Course Mappings

- GET /api/faculty-course-mappings
- POST /api/faculty-course-mappings
- DELETE /api/faculty-course-mappings/:facultyId/:courseNo

### Join-based Report Pages

- GET /api/reports/student-progress
- GET /api/reports/faculty-teaching-load

## Postman Testing

1. Open Postman.
2. Import postman/UniversityDBM.postman_collection.json.
3. Start backend server.
4. Execute requests module-wise.

## Highlights

- Database normalized to 3NF
- Primary and foreign keys with ON DELETE CASCADE where appropriate
- Stored procedures for CRUD operations
- SQL join report views and report procedures
- Express MVC architecture
- Validation middleware with express-validator
- SQL Server connection pooling with mssql
- Responsive React dashboard + sidebar
- Search, filter, sort, form validation, edit/delete actions
- Toast notifications and modern dark academic theme

## Notes

- Ensure SQL Server authentication is enabled if using SQL login credentials.
- If SQL Server is named instance, update DB_SERVER accordingly (example: localhost\\SQLEXPRESS).
- In production, set DB_ENCRYPT=true with proper certificates.

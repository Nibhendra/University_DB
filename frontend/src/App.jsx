import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import SidebarLayout from "./components/layout/SidebarLayout";
import DashboardPage from "./pages/DashboardPage";
import CollegesPage from "./pages/colleges/CollegesPage";
import DepartmentsPage from "./pages/departments/DepartmentsPage";
import CoursesPage from "./pages/courses/CoursesPage";
import FacultiesPage from "./pages/faculties/FacultiesPage";
import StudentsPage from "./pages/students/StudentsPage";
import ProgressReportsPage from "./pages/reports/ProgressReportsPage";
import FacultyCourseMappingsPage from "./pages/FacultyCourseMappingsPage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  return (
    <SidebarLayout>
      <Toaster position="top-right" toastOptions={{ style: { background: "#13324a", color: "#fff" } }} />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/colleges" element={<CollegesPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/faculties" element={<FacultiesPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/progress-reports" element={<ProgressReportsPage />} />
        <Route path="/faculty-course-mappings" element={<FacultyCourseMappingsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SidebarLayout>
  );
}

export default App;

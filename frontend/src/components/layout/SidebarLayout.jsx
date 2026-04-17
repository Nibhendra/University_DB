import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Colleges", path: "/colleges" },
  { label: "Departments", path: "/departments" },
  { label: "Courses", path: "/courses" },
  { label: "Faculties", path: "/faculties" },
  { label: "Students", path: "/students" },
  { label: "Progress Reports", path: "/progress-reports" },
  { label: "Faculty Course Mapping", path: "/faculty-course-mappings" },
  { label: "Report Pages", path: "/reports" }
];

function SidebarLayout({ children }) {
  return (
    <div className="min-h-screen bg-campus-900 text-slate-100">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row">
        <aside className="w-full border-b border-campus-700/80 bg-campus-800/90 p-5 shadow-glow lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
          <h1 className="font-display text-2xl tracking-wide text-accent-500">UniSphere</h1>
          <p className="mt-2 text-sm text-slate-300">University Management Portal</p>
          <nav className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm transition ${
                    isActive
                      ? "bg-accent-500 text-campus-900 font-semibold"
                      : "bg-campus-700/40 text-slate-200 hover:bg-campus-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="w-full p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default SidebarLayout;

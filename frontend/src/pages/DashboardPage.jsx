import { Link } from "react-router-dom";

const cards = [
  { label: "College Registry", path: "/colleges", color: "from-sky-500 to-cyan-400" },
  { label: "Department Grid", path: "/departments", color: "from-amber-500 to-orange-400" },
  { label: "Course Catalog", path: "/courses", color: "from-emerald-500 to-lime-400" },
  { label: "Faculty Hub", path: "/faculties", color: "from-rose-500 to-red-400" },
  { label: "Student Ledger", path: "/students", color: "from-indigo-500 to-blue-400" },
  { label: "Progress Reports", path: "/progress-reports", color: "from-teal-500 to-emerald-400" }
];

function DashboardPage() {
  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-3xl border border-campus-700 bg-gradient-to-br from-campus-700 via-campus-800 to-campus-900 p-7 shadow-glow">
        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent-500/20 blur-3xl" />
        <h2 className="font-display text-4xl text-white">University Intelligence Dashboard</h2>
        <p className="mt-3 max-w-2xl text-slate-200">
          Centralized control panel for colleges, academics, faculties, students, and performance analytics.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.path}
            to={card.path}
            className="group overflow-hidden rounded-2xl border border-campus-700 bg-campus-800 shadow-glow"
          >
            <div className={`h-2 bg-gradient-to-r ${card.color}`} />
            <div className="p-5">
              <h3 className="font-display text-2xl text-slate-100">{card.label}</h3>
              <p className="mt-2 text-sm text-slate-300 group-hover:text-white">Open module</p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default DashboardPage;

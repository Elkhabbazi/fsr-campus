import {
  Users,
  BookOpen,
  UserCheck,
  UserX,
} from "lucide-react";
import { useState, useEffect } from "react";
import { getEtudiants } from "../services/etudiantService";
import { getModules } from "../services/moduleService";
import StudentsDistribution from "../components/common/StudentsDistribution";
import StudentsPerModule from "../components/common/StudentsPerModule";
import "../styles/dashboard.css";
import StudentTable from "../components/common/StudentTable";
function Dashboard() {
  const [students, setStudents] = useState([]);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les données depuis PostgreSQL
  useEffect(() => {
    Promise.all([getEtudiants(), getModules()])
      .then(([studentsData, modulesData]) => {
        setStudents(studentsData);
        setModules(modulesData);
      })
      .catch((err) => {
        console.error("Erreur lors du chargement du Dashboard :", err);
        setError("Unable to load the statistics.");
      })
      .finally(() => setLoading(false));
  }, []);

  const assigned = students.filter((s) => s.moduleId).length;
  // Afficher "..." tant que les vraies valeurs ne sont pas disponibles
  const show = (value) => (loading || error ? "..." : value);

  const stats = [
    {
      title: "Students",
      value: show(students.length),
      description: "Total registered students",
      icon: Users,
      color: "lavender",
    },
    {
      title: "Modules",
      value: show(modules.length),
      description: "Available modules",
      icon: BookOpen,
      color: "yellow",
    },
    {
      title: "Assigned",
      value: show(assigned),
      description: "Students assigned",
      icon: UserCheck,
      color: "blue",
    },
    {
      title: "Unassigned",
      value: show(students.length - assigned),
      description: "Students without module",
      icon: UserX,
      color: "lilac",
    },
  ];

  return (
    <div className="dashboard">

      <section className="welcome-section">
        <div>
          <span className="welcome-label">
            ACADEMIC MANAGEMENT
          </span>

          <h2>Welcome to FSR Campus 👋</h2>

          <p>
            Your academic space. A smarter way to manage university life.
          </p>
        </div>
      </section>

      {error && <p>{error}</p>}

      <section className="stats-grid">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className={`stat-card ${stat.color}`}
              key={stat.title}
            >
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={22} />
                </div>
              </div>

              <h3>{stat.value}</h3>

              <p className="stat-title">{stat.title}</p>

              <span className="stat-description">
                {stat.description}
              </span>
            </div>
          );
        })}

      </section>
        <section className="charts-grid">
  <StudentsDistribution
    assigned={assigned}
    unassigned={students.length - assigned}
  />
  <StudentsPerModule modules={modules} />
</section>
<StudentTable students={students} />


    </div>
  );
}

export default Dashboard;
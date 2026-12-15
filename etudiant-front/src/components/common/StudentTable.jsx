import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
function StudentTable({ students = [] }) {
  // Aperçu : les 4 premiers étudiants reçus du backend
  const preview = students.slice(0, 4).map((s) => ({
    id: s.id,
    name: s.name,
    initials: `${s.prenom.charAt(0)}${s.nom.charAt(0)}`.toUpperCase(),
    module: s.module || "Not assigned",
    status: s.moduleId ? "Assigned" : "Unassigned",
  }));

    const navigate = useNavigate();
    
  return (
    <section className="student-table-card">
      <div className="table-header">
        <div>
          <h3>Student directory preview</h3>
          <p>A quick look at your students</p>
        </div>

       <button
  className="view-all-button"
 onClick={() => navigate("/etudiants")}
>
  View all students
</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Student ID</th>
              <th>Module</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {preview.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="student-info">
                    <div className="student-avatar">
                      {student.initials}
                    </div>
                    <strong>{student.name}</strong>
                  </div>
                </td>

                <td title={student.id}>{student.id.slice(0, 8)}</td>
                <td>{student.module}</td>

                <td>
                  <span className={`status ${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>

                <td>
                  <button
  className="table-action"
  aria-label={`View ${student.name}`}
  onClick={() => navigate("/etudiants", {
    state: { studentId: student.id }
  })}
>
  <Eye size={17} />
</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;
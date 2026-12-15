import "../styles/etudiant.css";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Search,
  Plus,
  Users,
  Filter,
  Pencil,
  Trash2,
  X
} from "lucide-react";
import { getEtudiants, createEtudiant, updateEtudiant, deleteEtudiant } from "../services/etudiantService";
import { getModules } from "../services/moduleService";



const emptyStudent = { nom: "", prenom: "", age: "", email: "", moduleId: "" };

function Etudiants() {
    const [showModal, setShowModal] = useState(false);
const location = useLocation();
const [newStudent, setNewStudent] = useState(emptyStudent);
const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedModule, setSelectedModule] = useState("All Modules");
  const [students, setStudents] = useState([]);
  const [moduleList, setModuleList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

// Charger les étudiants et les modules depuis PostgreSQL
useEffect(() => {
  Promise.all([getEtudiants(), getModules()])
    .then(([studentsData, modulesData]) => {
      setStudents(studentsData);
      setModuleList(modulesData);
    })
    .catch((err) => {
      console.error("Erreur lors du chargement des étudiants :", err);
      setError("Unable to load students.");
    })
    .finally(() => setLoading(false));
}, []);
useEffect(() => {
  if (location.state?.studentId) {
    setSearch(location.state.studentId);
  }
}, [location.state]);
  const modules = ["All Modules", ...moduleList.map((m) => m.nom)];
const [editingStudent, setEditingStudent] = useState(null);
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.id.toLowerCase().includes(search.toLowerCase());

    const matchesModule =
      selectedModule === "All Modules" ||
      student.module === selectedModule;

    return matchesSearch && matchesModule;
  });

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!confirmDelete) return;

  try {
    await deleteEtudiant(id);
    setStudents((current) => current.filter((student) => student.id !== id));
  } catch (err) {
    console.error("Erreur lors de la suppression de l'étudiant :", err);
    alert("Unable to delete the student.");
  }
};

const closeModal = () => {
  setShowModal(false);
  setEditingStudent(null);
  setNewStudent(emptyStudent);
};

const handleSaveStudent = async (e) => {
  e.preventDefault();
  setSaving(true);
  try {
    if (editingStudent) {
      const updated = await updateEtudiant(editingStudent.id, newStudent);
      setStudents((current) =>
        current.map((s) => (s.id === updated.id ? updated : s))
      );
    } else {
      const created = await createEtudiant(newStudent);
      setStudents((current) => [...current, created]);
    }
    closeModal();
  } catch (err) {
    console.error("Erreur lors de l'enregistrement de l'étudiant :", err);
    alert("Unable to save the student.");
  } finally {
    setSaving(false);
  }
};

  return (
    <div className="students-page">

      <div className="page-heading">
        <div>
          <p className="section-eyebrow">ACADEMIC MANAGEMENT</p>
          <h1>Students</h1>
          <p>Manage and organize your student directory.</p>
        </div>

        <button
  className="add-student-button"
  onClick={() => setShowModal(true)}
>
          <Plus size={18} />
          Add Student
        </button>
      </div>

{showModal && (
  <div className="modal-overlay">
    <div className="student-modal">

      <div className="modal-header">
        <div>
          <p className="section-eyebrow">STUDENT MANAGEMENT</p>
          <h2>{editingStudent ? "Edit Student" : "Add New Student"}</h2>

<p>
  {editingStudent
    ? "Update the student's information below."
    : "Enter the student's information below."}
</p>
        </div>

        <button
          className="close-modal"
          onClick={closeModal}
          type="button"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSaveStudent}>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            placeholder="Enter last name"
            value={newStudent.nom}
            onChange={(e) =>
              setNewStudent({ ...newStudent, nom: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            placeholder="Enter first name"
            value={newStudent.prenom}
            onChange={(e) =>
              setNewStudent({ ...newStudent, prenom: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            placeholder="e.g. 22"
            value={newStudent.age}
            onChange={(e) =>
              setNewStudent({ ...newStudent, age: e.target.value })
            }
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={newStudent.email}
            onChange={(e) =>
              setNewStudent({ ...newStudent, email: e.target.value })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Module</label>
          <select
            value={newStudent.moduleId}
            onChange={(e) =>
              setNewStudent({ ...newStudent, moduleId: e.target.value })
            }
            required
          >
            <option value="">Select a module</option>
            {moduleList.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nom}
              </option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={closeModal}
          >
            Cancel
          </button>

          <button type="submit" className="save-student-button" disabled={saving}>
  {editingStudent ? (
    <>
      <Pencil size={17} />
      Save Changes
    </>
  ) : (
    <>
      <Plus size={17} />
      Add Student
    </>
  )}
</button>
        </div>

      </form>
    </div>
  </div>
)}

      <div className="students-toolbar">

        <div className="students-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or student ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="students-filter">
          <Filter size={18} />

          <select
            value={selectedModule}
            onChange={(e) => setSelectedModule(e.target.value)}
          >
            {modules.map((module) => (
              <option key={module} value={module}>
                {module}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="students-table-container">

        <div className="table-heading">
          <div>
            <h3>Student Directory</h3>
            <p>{loading ? "Loading..." : `${filteredStudents.length} students found`}</p>
            {error && <p>{error}</p>}
          </div>
        </div>

        <table className="students-table">

          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Age</th>
              <th>Email Address</th>
              <th>Module</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td title={student.id}>{student.id.slice(0, 8)}</td>

                <td className="student-name">
                  <div className="student-avatar">
                    {student.name.charAt(0)}
                  </div>
                  {student.name}
                </td>

                <td>{student.age}</td>

                <td>{student.email || "Not provided"}</td>

                <td>
                  <span className="module-badge">
                    {student.module || "No module"}
                  </span>
                </td>

                <td>
                  <div className="student-actions">
                    <button
  className="edit-action"
  title="Edit student"
  onClick={() => {
    setEditingStudent(student);
    setNewStudent({
      nom: student.nom,
      prenom: student.prenom,
      age: student.age ?? "",
      email: student.email,
      moduleId: student.moduleId,
    });
    setShowModal(true);
  }}
>
  <Pencil size={16} />
</button>

                    <button
                      className="delete-action"
                      title="Delete student"
                      onClick={() => handleDelete(student.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {!loading && !error && filteredStudents.length === 0 && (
              <tr>
                <td colSpan="6" className="empty-table">
                  <Users size={28} />
                  <p>No students found.</p>
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Etudiants;
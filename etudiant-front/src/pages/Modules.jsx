import "../styles/modules.css";
import { BookOpen, Search, Plus, Filter, Trash2, Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import { getModules, createModule, deleteModule, updateModule } from "../services/moduleService";
// Ajouter les informations d'affichage attendues par les cartes
const formatModule = (module) => ({
  ...module,
  name: module.nom || "",
  description: `Code : ${module.code}`,
  master: module.master || "Master non défini",
  masterValue: module.master || "", // valeur réelle, pour le formulaire
  semester: module.semestre
    ? `Semestre ${module.semestre}`
    : "Semestre non défini",
  color: "purple",
});

function Modules() {
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);

const [newModule, setNewModule] = useState({ nom: "", code: "", semestre: "", master: "" });
const [saving, setSaving] = useState(false);
const [editingId, setEditingId] = useState(null); // null = mode ajout

const [modules, setModules] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchModules = async () => {
    try {
      const data = await getModules();
      console.log("Modules reçus depuis PostgreSQL :", data);
      setModules(data.map(formatModule));
    } catch (error) {
      console.error("Erreur lors du chargement des modules :", error);
      setError("Impossible de charger les modules.");
    } finally {
      setLoading(false);
    }
  };

  fetchModules();
}, []);

// Fermer la fenêtre et vider le formulaire
const closeModal = () => {
  setShowModal(false);
  setEditingId(null);
  setNewModule({ nom: "", code: "", semestre: "", master: "" });
};

// Ouvrir la fenêtre avec les valeurs du module à modifier
const handleEditModule = (module) => {
  setEditingId(module.id);
  setNewModule({
    nom: module.nom || "",
    code: module.code || "",
    semestre: module.semestre ? String(module.semestre) : "",
    master: module.masterValue,
  });
  setShowModal(true);
};

const handleSaveModule = async () => {
  const nom = newModule.nom.trim();
  const code = newModule.code.trim();

  const semestre = Number(newModule.semestre);

  const master = newModule.master.trim();

  if (!nom || !code || !semestre || !master) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  setSaving(true);
  try {
    if (editingId) {
      const updated = await updateModule(editingId, { nom, code, semestre, master });
      setModules((current) =>
        current.map((module) =>
          module.id === editingId ? formatModule(updated) : module
        )
      );
    } else {
      const created = await createModule({ nom, code, semestre, master });
      setModules((current) => [...current, formatModule(created)]);
    }
    closeModal();
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du module :", error);
    alert("Impossible d'enregistrer le module.");
  } finally {
    setSaving(false);
  }
};

const handleDeleteModule = async (id) => {
  const confirmDelete = window.confirm(
    "Voulez-vous vraiment supprimer ce module ?"
  );

  if (!confirmDelete) return;

  try {
    await deleteModule(id);
    setModules((current) => current.filter((module) => module.id !== id));
  } catch (error) {
    console.error("Erreur lors de la suppression du module :", error);
    alert("Impossible de supprimer le module.");
  }
};
const filteredModules = modules.filter((module) =>
  module.name.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="modules-page">
      <div className="modules-header">
        <div>
          <h1>Modules</h1>
          <p>Gérez les modules de votre établissement</p>
        </div>

       <button
  className="add-module-btn"
  onClick={() => setShowModal(true)}
>
  <Plus size={18} />
  Ajouter un module
</button>
      </div>

      <div className="modules-toolbar">
        <div className="modules-search">
          <Search size={18} />
          <input
  type="text"
  placeholder="Rechercher un module..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
        </div>

        <button className="filter-btn">
          <Filter size={18} />
          Filtrer
        </button>
      </div>

      {loading && <p>Chargement des modules...</p>}

{error && <p>{error}</p>}

<div className="modules-grid">

  {!loading && !error && filteredModules.map((module) => (
    <div className="module-card" key={module.id}>
      <div className={`module-icon ${module.color}`}>
        <BookOpen size={24} />
      </div>

      <h3>{module.name}</h3>
      <p>{module.description}</p>

      <div className="module-info">
        <span>{module.master}</span>
        <span>{module.semester}</span>
      </div>

      <div className="module-actions">
        <button
          className="edit-module-btn"
          onClick={() => handleEditModule(module)}
          title="Modifier ce module"
        >
          <Pencil size={17} />
        </button>

        <button
          className="delete-module-btn"
          onClick={() => handleDeleteModule(module.id)}
          title="Supprimer ce module"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  ))}

</div>

{!loading && !error && filteredModules.length === 0 && (
  <p>Aucun module trouvé.</p>
)}


      {showModal && (
        <div className="modal-overlay">
          <div className="module-modal">

            <div className="modal-header">
              <h2>{editingId ? "Modifier le module" : "Ajouter un module"}</h2>
              <button
                className="close-modal"
                onClick={closeModal}
              >
                X
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveModule();
              }}
            >

              <label>Nom du module</label>
              <input
                type="text"
                placeholder="Ex : Développement Web"
                value={newModule.nom}
                onChange={(e) =>
                  setNewModule({ ...newModule, nom: e.target.value })
                }
              />

              <label>Code</label>
              <input
                type="text"
                placeholder="Ex : DW"
                value={newModule.code}
                onChange={(e) =>
                  setNewModule({ ...newModule, code: e.target.value })
                }
              />

              <label>Semestre</label>
              <select
                value={newModule.semestre}
                onChange={(e) =>
                  setNewModule({ ...newModule, semestre: e.target.value })
                }
              >
                <option value="">Choisir un semestre</option>
                <option value="1">Semestre 1</option>
                <option value="2">Semestre 2</option>
              </select>

              <label>Master</label>
              <input
                type="text"
                placeholder="Ex : Master IDLD"
                value={newModule.master}
                onChange={(e) =>
                  setNewModule({ ...newModule, master: e.target.value })
                }
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Annuler
                </button>

                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? "Enregistrement..." : editingId ? "Enregistrer" : "Ajouter"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Modules;
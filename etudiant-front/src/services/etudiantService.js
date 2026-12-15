import api from "./api";

// Convertir un étudiant du backend vers le format utilisé par la page
const toStudent = (e) => ({
  id: e.idEtudiant,
  nom: e.nom || "",
  prenom: e.prenom || "",
  name: `${e.prenom || ""} ${e.nom || ""}`.trim(),
  age: e.age,
  email: e.email || "",
  module: e.module?.nom || "",
  moduleId: e.module?.idModule || "",
});

// Récupérer tous les étudiants
export const getEtudiants = async () => {
  const response = await api.get("/api/etudiants");
  return response.data.map(toStudent);
};

// Préparer les données envoyées au backend
const toPayload = ({ nom, prenom, age, email, moduleId }) => ({
  nom,
  prenom,
  age: Number(age),
  email,
  module: { idModule: moduleId },
});

// Ajouter un étudiant (l'identifiant est créé par le backend)
export const createEtudiant = async (student) => {
  const response = await api.post("/api/etudiants", toPayload(student));
  return toStudent(response.data);
};

// Modifier un étudiant
export const updateEtudiant = async (id, student) => {
  const response = await api.put(`/api/etudiants/${id}`, toPayload(student));
  return toStudent(response.data);
};

// Supprimer un étudiant
export const deleteEtudiant = async (id) => {
  await api.delete(`/api/etudiants/${id}`);
};
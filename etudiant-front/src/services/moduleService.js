import api from "./api";

// Convertir un module du backend vers le format utilisé par React
const toModule = (module) => ({
  id: module.idModule,
  nom: module.nom,
  code: module.code,
  semestre: module.semestre,
  master: module.master,
  etudiants: module.etudiants || [],
});

// Récupérer tous les modules
export const getModules = async () => {
  const response = await api.get("/api/modules");
  return response.data.map(toModule);
};

// Ajouter un module dans PostgreSQL (l'identifiant est créé par le backend)
export const createModule = async ({ nom, code, semestre, master }) => {
  const response = await api.post("/api/modules", { nom, code, semestre, master });
  return toModule(response.data);
};

// Supprimer un module dans PostgreSQL
export const deleteModule = async (id) => {
  await api.delete(`/api/modules/${id}`);
};

// Modifier un module dans PostgreSQL
export const updateModule = async (id, { nom, code, semestre, master }) => {
  const response = await api.put(`/api/modules/${id}`, { nom, code, semestre, master });
  return toModule(response.data);
};
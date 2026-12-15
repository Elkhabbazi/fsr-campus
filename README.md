# FSR Campus

Application web de gestion universitaire (étudiants, modules, tableau de bord), réalisée dans le cadre du module **Systèmes distribués** du Master IDLD.

L'application suit une architecture distribuée en trois services exécutés avec Docker :

```
Navigateur ──► Nginx + React (5173) ──► Spring Boot (6060) ──► PostgreSQL (5433)
```

## Fonctionnalités

- **Modules** : ajout, modification, suppression, recherche. Chaque module a un nom, un code, un semestre (1 ou 2) et un master.
- **Étudiants** : ajout, modification, suppression, recherche et filtre par module. Chaque étudiant a un nom, un prénom, un âge, un email et un module.
- **Dashboard** : nombre d'étudiants et de modules, étudiants affectés ou non, répartition par module et aperçu des étudiants.
- **Persistance** : les données restent enregistrées après l'arrêt des conteneurs grâce à un volume PostgreSQL.

## Technologies

| Couche | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS, Axios, React Router, Lucide React, Recharts |
| Backend | Java 17, Spring Boot, Spring Data JPA, Hibernate, Spring Data REST, Maven |
| Base de données | PostgreSQL 17 (Alpine) |
| Conteneurisation | Docker, Docker Compose, Nginx |

## Structure du projet

```
.
├── etudiant-front/        # Application React (Vite)
│   ├── src/
│   │   ├── pages/         # Dashboard, Etudiants, Modules
│   │   ├── components/    # Composants du layout et du dashboard
│   │   ├── services/      # Appels à l'API avec Axios
│   │   └── styles/        # Fichiers CSS
│   ├── Dockerfile         # Build Node 22, puis service avec Nginx
│   └── nginx.conf         # Redirection des routes React vers index.html
└── etudiant-ms/           # API Spring Boot
    ├── src/main/java/com/example/etudiantms/
    │   ├── entities/      # Etudiant, Module
    │   ├── repositories/  # Accès aux données (Spring Data JPA)
    │   └── web/           # Contrôleurs REST et configuration CORS
    ├── Dockerfile
    └── docker-compose.yml # Lance la base, le backend et le frontend
```

## Lancer le projet

**Prérequis :** Docker Desktop installé et démarré.

Depuis le dossier `etudiant-ms` :

```bash
docker compose up -d --build
```

Attendre environ 30 secondes que Spring Boot démarre, puis ouvrir :

| Service | Adresse |
|---|---|
| Application | http://localhost:5173 |
| API des modules | http://localhost:6060/api/modules |
| API des étudiants | http://localhost:6060/api/etudiants |

Pour arrêter l'application en conservant les données :

```bash
docker compose down
```

> N'ajoutez pas l'option `-v` : elle supprime aussi le volume PostgreSQL et donc toutes les données.

## API REST

| Méthode | Adresse | Description |
|---|---|---|
| GET | `/api/modules` | Liste des modules |
| POST | `/api/modules` | Ajouter un module |
| PUT | `/api/modules/{id}` | Modifier un module |
| DELETE | `/api/modules/{id}` | Supprimer un module (ses étudiants sont détachés) |
| GET | `/api/etudiants` | Liste des étudiants |
| POST | `/api/etudiants` | Ajouter un étudiant |
| PUT | `/api/etudiants/{id}` | Modifier un étudiant |
| DELETE | `/api/etudiants/{id}` | Supprimer un étudiant |

Les identifiants sont des UUID générés par le backend. L'étudiant est rattaché à son module par `module.idModule`.

## Choix techniques

- **CORS** : le frontend (port 5173) et le backend (port 6060) ont des origines différentes. La configuration CORS de Spring MVC s'applique aux contrôleurs `/api`, mais pas aux adresses `/modules` et `/etudiants` générées automatiquement par Spring Data REST. Le frontend utilise donc uniquement `/api`.
- **Nginx** : `try_files $uri $uri/ /index.html` permet de recharger directement une route React Router comme `/modules`.
- **Réseau Docker** : le backend joint la base par le nom du service, `jdbc:postgresql://db:5432/etudiants-bd-pg`.
- **Ordre de démarrage** : le backend attend que PostgreSQL soit prêt grâce à un `healthcheck`.

## Limites connues

- Pas d'authentification.
- Pas de validation des données côté backend (elle existe seulement dans les formulaires).
- Les identifiants PostgreSQL sont écrits dans `docker-compose.yml` : acceptable pour un TP, à externaliser dans un projet réel.

## Auteur

Projet réalisé par **Elkhabbazi Fatima-ezzahrae**, Master IDLD.
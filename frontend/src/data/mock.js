export const TODAY = new Date(2026, 11, 21);

export const mockUser = {
  firstName: "Thomas",
  lastName: "Awounfoet",
  email: "thomas@pis.demo",
  country: "France",
  timezone: "Europe/Paris",
  contexts: ["Personnel", "Professionnel", "Famille"],
};

export const DEMO_CREDENTIALS = { email: "thomas@pis.demo", password: "demo1234" };

export const initialTimeline = [
  { id: "t1", date: "2026-12-21", title: "Point professionnel", description: "Bilan d'avancement et prochaines étapes." },
  { id: "t2", date: "2026-12-20", title: "Sortie longue · 25 km", description: "Entraînement course à pied - endurance." },
  { id: "t3", date: "2026-12-16", title: "Réunion équipe Data", description: "Point projet et priorités du trimestre." },
];

export const initialEvents = [
  { id: "e1", date: "2026-12-23", title: "Démarches administratives", description: "Mise à jour de dossier." },
  { id: "e2", date: "2026-12-26", title: "Sortie vélo", description: "Sortie sportive - longue distance." },
  { id: "e3", date: "2026-12-29", title: "Bilan de fin d'année", description: "Revue personnelle et objectifs." },
];

export const initialGoals = [
  { id: "g1", icon: "run", title: "Marathon de Copenhague 2027", progress: 60 },
  { id: "g2", icon: "cert", title: "Certification Linux", progress: 75 },
  { id: "g3", icon: "laptop", title: "Projet PIS", progress: 90 },
];

export const mockStats = { documentsToReview: 2, dataQuality: 96 };

export const lifeDomains = [
  { key: "identite", label: "Identité", desc: "État civil, contact, etc.", icon: "User" },
  { key: "sante", label: "Santé", desc: "Suivi, prévention, etc.", icon: "HeartPulse" },
  { key: "finances", label: "Finances", desc: "Revenus, dépenses, patrimoine, etc.", icon: "Coins" },
  { key: "carriere", label: "Carrière", desc: "Parcours, postes, projets, etc.", icon: "Briefcase" },
  { key: "formation", label: "Formation", desc: "Diplômes, certifications, formations, etc.", icon: "GraduationCap" },
  { key: "relations", label: "Relations", desc: "Foyer, proches, réseau personnel, etc.", icon: "Users" },
  { key: "mobilite", label: "Mobilité", desc: "Déplacements, véhicules, voyages, etc.", icon: "Car" },
  { key: "documents", label: "Documents", desc: "Pièces, contrats, justificatifs, etc.", icon: "FileText" },
];

export const governance = [
  { key: "source", label: "Source principale", value: "Saisie personnelle", icon: "Database" },
  { key: "validation", label: "Validation", value: "Vérifiées (95 %)", icon: "CircleCheck" },
  { key: "confidentialite", label: "Confidentialité", value: "Privé - usage personnel", icon: "Lock" },
];

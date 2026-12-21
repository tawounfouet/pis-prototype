export const TODAY = new Date(2026, 11, 21);

export const mockUser = {
  firstName: "Thomas",
  lastName: "Awounfoet",
  email: "thomas@pis.demo",
  country: "France",
  timezone: "Europe/Paris",
  contexts: ["Personnel", "Professionnel", "Famille"],
  birthDate: "1990-04-12",
  birthPlace: "Lyon",
  nationality: "Française",
  maritalStatus: "Marié",
  phone: "+33 6 12 34 56 78",
  address: "12 rue des Lilas",
  postalCode: "69003",
  city: "Lyon",
  showDaily: true,
};

export const DEMO_CREDENTIALS = { email: "thomas@pis.demo", password: "demo1234" };

export const initialTimeline = [
  { id: "t1", context: "Personnel", date: "2026-12-21", title: "Point professionnel", description: "Bilan d'avancement et prochaines étapes." },
  { id: "t2", context: "Personnel", date: "2026-12-20", title: "Sortie longue · 25 km", description: "Entraînement course à pied - endurance." },
  { id: "t3", context: "Personnel", date: "2026-12-16", title: "Réunion équipe Data", description: "Point projet et priorités du trimestre." },
  { id: "t4", context: "Professionnel", date: "2026-12-18", title: "Livraison du sprint", description: "Mise en production et démonstration." },
  { id: "t5", context: "Professionnel", date: "2026-12-15", title: "Atelier architecture data", description: "Cadrage du modèle de données." },
  { id: "t6", context: "Famille", date: "2026-12-19", title: "Dîner chez les grands-parents", description: "Repas de famille." },
  { id: "t7", context: "Famille", date: "2026-12-14", title: "Spectacle de l'école", description: "Représentation de fin de trimestre." },
];

export const initialEvents = [
  { id: "e1", context: "Personnel", date: "2026-12-23", title: "Démarches administratives", description: "Mise à jour de dossier." },
  { id: "e2", context: "Personnel", date: "2026-12-26", title: "Sortie vélo", description: "Sortie sportive - longue distance." },
  { id: "e3", context: "Personnel", date: "2026-12-29", title: "Bilan de fin d'année", description: "Revue personnelle et objectifs." },
  { id: "e4", context: "Famille", date: "2026-12-24", title: "Réveillon en famille", description: "Dîner de Noël à la maison." },
  { id: "e5", context: "Famille", date: "2027-01-05", title: "Anniversaire de maman", description: "Prévoir le cadeau et le repas." },
  { id: "e6", context: "Professionnel", date: "2026-12-22", title: "Revue trimestrielle", description: "Présentation des résultats du trimestre." },
  { id: "e7", context: "Professionnel", date: "2027-01-12", title: "Entretien annuel", description: "Bilan de l'année et objectifs." },
];

export const initialHealth = [
  { id: "h1", type: "rdv", date: "2027-01-08", title: "Médecin traitant", description: "Visite annuelle · 9h30" },
  { id: "h2", type: "rdv", date: "2027-01-22", title: "Dentiste", description: "Contrôle et détartrage." },
  { id: "h3", type: "bilan", date: "2026-11-12", title: "Bilan sanguin", description: "Résultats dans les normes." },
  { id: "h4", type: "bilan", date: "2027-02-03", title: "Test d'effort", description: "Avant la préparation marathon." },
  { id: "h5", type: "rappel", date: "2026-12-23", title: "Renouveler l'ordonnance", description: "Lunettes de vue." },
  { id: "h6", type: "rappel", date: "2027-03-01", title: "Rappel de vaccin", description: "Tétanos - à planifier." },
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

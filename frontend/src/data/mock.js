const now = new Date();
export const TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());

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
  weeklyKmTarget: 40,
};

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
  { id: "g1", context: "Personnel", icon: "run", title: "Marathon de Copenhague 2027", progress: 60 },
  { id: "g2", context: "Personnel", icon: "cert", title: "Certification Linux", progress: 75 },
  { id: "g3", context: "Personnel", icon: "laptop", title: "Projet PIS", progress: 90 },
  { id: "g4", context: "Professionnel", icon: "laptop", title: "Migration plateforme data", progress: 45 },
  { id: "g5", context: "Professionnel", icon: "cert", title: "Certification cloud", progress: 30 },
  { id: "g6", context: "Famille", icon: "laptop", title: "Vacances d'été 2027", progress: 20 },
  { id: "g7", context: "Famille", icon: "run", title: "Sortie sportive mensuelle", progress: 50 },
];

export const DOC_CATEGORIES = ["Identité", "Santé", "Finances", "Logement", "Véhicule", "Formation", "Autre"];

export const initialDocuments = [
  { id: "d1", category: "Identité", date: "2031-06-14", title: "Passeport", description: "Valable 10 ans.", flagged: false },
  { id: "d2", category: "Identité", date: "2027-01-10", title: "Carte d'identité", description: "Renouvellement à prévoir.", flagged: false },
  { id: "d3", category: "Finances", date: "", title: "Avis d'imposition 2026", description: "Montant à contrôler.", flagged: true },
  { id: "d4", category: "Logement", date: "2027-09-01", title: "Attestation d'assurance habitation", description: "", flagged: false },
  { id: "d5", category: "Véhicule", date: "2033-03-02", title: "Permis de conduire", description: "", flagged: false },
  { id: "d6", category: "Formation", date: "", title: "Diplôme de master", description: "Sans date d'expiration.", flagged: false },
];

export const initialFinances = [
  { id: "f1", type: "revenu", date: "2026-12-01", title: "Salaire", amount: 3200, description: "" },
  { id: "f2", type: "revenu", date: "2026-12-10", title: "Mission freelance", amount: 450, description: "" },
  { id: "f3", type: "depense", date: "2026-12-03", title: "Loyer", amount: 1100, category: "Logement", description: "" },
  { id: "f4", type: "depense", date: "2026-12-05", title: "Abonnements", amount: 65, category: "Abonnements", description: "Téléphone, internet, streaming." },
  { id: "f5", type: "depense", date: "2026-12-08", title: "Transport", amount: 86, category: "Transport", description: "" },
  { id: "f6", type: "depense", date: "2026-12-12", title: "Courses", amount: 420, category: "Alimentation", description: "" },
  { id: "f7", type: "revenu", date: "2026-11-01", title: "Salaire", amount: 3200, description: "" },
  { id: "f8", type: "depense", date: "2026-11-03", title: "Loyer", amount: 1100, category: "Logement", description: "" },
  { id: "f9", type: "depense", date: "2026-11-14", title: "Courses", amount: 390, category: "Alimentation", description: "" },
];

export const mockStats = { dataQuality: 96 };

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

export const initialLife = [
  { id: "l1", category: "Études", date: "2014-09-01", title: "Diplôme de master", description: "Fin des études supérieures." },
  { id: "l2", category: "Carrière", date: "2015-01-12", title: "Premier emploi", description: "Début de carrière dans la data." },
  { id: "l3", category: "Logement", date: "2019-06-15", title: "Emménagement à Lyon", description: "" },
  { id: "l4", category: "Famille", date: "2021-09-04", title: "Mariage", description: "" },
  { id: "l5", category: "Voyage", date: "2024-08-10", title: "Voyage au Japon", description: "Trois semaines entre Tokyo et Kyoto." },
];

export const initialCareer = [
  { id: "c1", type: "CDI", date: "2021-03-01", endDate: "", company: "DataNova", title: "Lead Data Engineer", description: "Pilotage de la plateforme data." },
  { id: "c2", type: "CDI", date: "2017-09-01", endDate: "2021-02-28", company: "Infolys", title: "Data Engineer", description: "Pipelines et entrepôt de données." },
  { id: "c3", type: "CDD", date: "2015-01-12", endDate: "2017-08-31", company: "Statéo", title: "Analyste de données", description: "Reporting et études." },
];

export const initialRefs = {
  docCategories: DOC_CATEGORIES,
  lifeCategories: ["Naissance", "Études", "Carrière", "Famille", "Logement", "Voyage", "Autre"],
  expenseCategories: ["Logement", "Alimentation", "Transport", "Abonnements", "Loisirs", "Santé", "Autre"],
  contractTypes: ["CDI", "CDD", "Freelance", "Stage", "Alternance"],
};

export const initialRelations = [
  { id: "r1", group: "foyer", relation: "Épouse", date: "1991-12-28", title: "Claire Awounfoet", phone: "+33 6 98 76 54 32", description: "" },
  { id: "r2", group: "foyer", relation: "Fils", date: "2023-05-17", title: "Léo Awounfoet", phone: "", description: "" },
  { id: "r3", group: "proche", relation: "Mère", date: "1962-01-05", title: "Marie Awounfoet", phone: "+33 6 11 22 33 44", description: "" },
  { id: "r4", group: "proche", relation: "Sœur", date: "1993-01-15", title: "Sophie Bernard", phone: "", description: "" },
  { id: "r5", group: "proche", relation: "Ami", date: "1989-08-22", title: "Julien Morel", phone: "", description: "Rencontré à l'université." },
];

export const initialEducation = [
  { id: "s1", type: "diplome", status: "Validé", date: "2014-09-01", title: "Master Informatique décisionnelle", organisme: "Université", description: "" },
  { id: "s2", type: "diplome", status: "Validé", date: "2012-07-01", title: "Licence Informatique", organisme: "Université", description: "" },
  { id: "s3", type: "certification", status: "En cours", date: "2027-03-15", title: "Certification Linux", organisme: "", description: "Examen prévu en mars." },
  { id: "s4", type: "certification", status: "Prévu", date: "", title: "Certification cloud", organisme: "", description: "" },
  { id: "s5", type: "formation", status: "Validé", date: "2023-10-12", title: "Gestion de projet agile", organisme: "", description: "Formation de trois jours." },
  { id: "s6", type: "formation", status: "En cours", date: "2026-11-02", title: "Danois débutant", organisme: "", description: "Cours du soir." },
];

export const SPORTS = ["Course", "Vélo", "Natation", "Marche", "Autre"];

export const initialActivities = [
  { id: "a1", sport: "Course", date: "2026-12-21", title: "Footing de récupération", distance: 6, duration: 38, description: "" },
  { id: "a2", sport: "Course", date: "2026-12-20", title: "Sortie longue", distance: 25, duration: 150, description: "Endurance fondamentale." },
  { id: "a3", sport: "Course", date: "2026-12-17", title: "Fractionné", distance: 8, duration: 45, description: "10 × 400 m." },
  { id: "a4", sport: "Vélo", date: "2026-12-15", title: "Trajet à vélo", distance: 22, duration: 60, description: "" },
  { id: "a5", sport: "Natation", date: "2026-12-14", title: "Piscine", distance: 1.5, duration: 40, description: "" },
  { id: "a6", sport: "Course", date: "2026-12-12", title: "Sortie longue", distance: 22, duration: 130, description: "" },
  { id: "a7", sport: "Vélo", date: "2026-12-09", title: "Sortie vélo", distance: 30, duration: 80, description: "" },
];

# PIS – Personal Information System (PRD)
## Problem
Repliquer en React le tableau de bord PIS (capture fournie). Frontend seul, données mockées (localStorage).
## Implémenté (déc. 2026)
- Login MOCKÉ (email/mdp thomas@pis.demo / demo1234 + bouton Google simulé), garde de route
- Dashboard fidèle: sidebar, topbar, profil, 4 stats, chronologie, à venir + mini-calendrier, objectifs, domaines de vie, gouvernance
- Filtre par contexte: événements + chronologie ont un `context`; À venir, stat, calendrier, chronologie filtrés (clé `pis_events_v2`)
- Gestion des événements: clic sur une ligne « À venir » -> dialog modifier/supprimer (RecordDialog générique, EventDialog global dans AppLayout via `editingId`)
- Recherche globale (GlobalSearch): événements, objectifs, domaines de vie, insensible aux accents
- Page Santé (/sante): rendez-vous, bilans, rappels avec ajout/édition/suppression (`pis_health`)
- Profil persistant (`pis_profile`, fusionné dans `session`); page Identité (/identite): état civil + coordonnées éditables
- Page Paramètres (/parametres): fuseau horaire, interrupteur Résumé du jour, gestion des contextes (ajout/suppression gardée), réinitialisation des données, déconnexion
- Objectifs modifiables (GoalDialog): ajout, avancement, terminé/rouvrir, suppression; stat = objectifs non terminés
- Résumé du jour (DailySummary): événements du jour (tous contextes) + éléments santé des 7 prochains jours
- Objectifs par contexte (`pis_goals_v2`, champ `context`): panneau, stat et recherche filtrés/étiquetés
- Page Documents (/documents, `pis_documents`): liste, date d'expiration facultative, statut auto (expiré / expire sous 30 j) + signalement manuel, filtre « À vérifier »; stat du dashboard calculée (lib/documents.js)
- Page Finances (/finances, `pis_finances`): revenus/dépenses par mois, totaux + solde, ajout/édition/suppression (RecordDialog avec champ montant)
- Pas de téléversement de fichiers (non demandé) ; si ajouté plus tard -> skill object-storage + backend
## Backlog
- P0: vrai backend FastAPI/Mongo + vraie auth (Google/email gérée par Emergent) — auth actuelle MOCKÉE
- P2: pages par domaine (Finances, Documents, Identité...), objectifs éditables

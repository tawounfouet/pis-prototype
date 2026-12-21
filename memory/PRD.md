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
- Pièces jointes des documents: PDF/images (15 Mo max) stockés dans IndexedDB du navigateur (lib/files.js) — choix utilisateur « dans ce navigateur uniquement »; ouverture dans un nouvel onglet, retrait, effacés à la réinitialisation
- Résumé du jour: 3e colonne documents expirés / expirant sous 30 jours
- Pages Événements de vie (/evenements, `pis_life`), Parcours professionnel (/carriere, `pis_career`), Référentiels (/referentiels, `pis_refs`: catégories documents / événements de vie, types de contrat, suppression bloquée si utilisée), Confidentialité (/confidentialite: état du stockage, inventaire, export JSON, effacement)
- Pages Relations & foyer (/relations, `pis_relations`: foyer/proches, anniversaire, prochain âge) et Formation (/formation, `pis_education`: diplômes, certifications, formations, statut Validé/En cours/Prévu)
- Résumé du jour: 4e colonne anniversaires des 30 prochains jours
- Sauvegarde complète: export JSON versionné + import validé (lib/backup.js) sur la page Confidentialité, remplace les données du navigateur (pièces jointes non incluses)
- Page Activités (/activites, `pis_activities`): séances de sport, navigation par semaine (lun–dim), totaux séances / distance / durée; incluse dans export/import
- Recherche globale étendue: documents, relations, formation, finances (navigation vers la page)
- Plus aucune page en squelette (Placeholder ne sert qu'aux routes inconnues)
## Backlog
- P0: vrai backend FastAPI/Mongo + vraie auth (Google/email gérée par Emergent) — auth actuelle MOCKÉE
- P2: pages par domaine (Finances, Documents, Identité...), objectifs éditables

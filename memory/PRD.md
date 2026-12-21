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
## Backlog
- P0: vrai backend FastAPI/Mongo + vraie auth (Google/email gérée par Emergent) — auth actuelle MOCKÉE
- P2: pages par domaine (Finances, Documents, Identité...), objectifs éditables

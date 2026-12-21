# PIS – Personal Information System (PRD)
## Problem
Repliquer en React le tableau de bord PIS (capture fournie). Frontend seul, données mockées.
## Implémenté (déc. 2026)
- Login MOCKÉ (email/mdp thomas@pis.demo / demo1234 + bouton Google simulé), garde de route
- Dashboard fidèle: sidebar, topbar, profil, 4 stats, chronologie, à venir + mini-calendrier, objectifs, domaines de vie, gouvernance
- Ajout d'événement (dialog) persisté en localStorage; sélecteur de contexte; pages sections en squelette
## Backlog
- P0: vrai backend FastAPI/Mongo + vraie auth
- P1: filtrage par contexte, détail/suppression d'événements, recherche globale
- P2: pages par domaine (Santé, Finances, Documents...)

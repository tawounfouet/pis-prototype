# PIS – Personal Information System (PRD)
## Problem
Repliquer en React le tableau de bord PIS (capture fournie), puis l'étendre en vraie application personnelle multi-comptes.

## Architecture
- Frontend React (CRA/craco), contexte unique `src/context/AppContext.js`, pages dans `src/pages`, dialog générique `components/RecordDialog.jsx`
- Auth: Clerk géré par Emergent (email + mot de passe, Google). `backend/clerk_auth.py` (copié de la recette, ne pas réécrire), `components/auth/ClerkAuthProvider.jsx`, pages `/sign-in/*` et `/sign-up/*` (`pages/Login.jsx`)
- Données: un document par compte dans Mongo `user_data` {user_id, data_json, version, updated_at}. `GET/PUT /api/me/data` protégés par `require_user`; verrou optimiste (`base_version`, 409 si périmé), 1,5 Mo max, champs inconnus refusés (422)
- Synchronisation front: état complet en mémoire, envoi différé 0,8 s, copie par compte dans localStorage `pis:{userId}` (choix utilisateur: en ligne + copie navigateur par compte), indicateur `sync-status` dans la Topbar, reprise hors ligne
- Anciennes données sans connexion (clés `pis_*`) rattachées au premier compte qui se connecte sur le navigateur, puis supprimées; nouveau compte = espace vide au nom du compte
- Pièces jointes des documents: IndexedDB du navigateur uniquement (choix utilisateur), `lib/files.js`
- `TODAY` = date réelle du jour (plus de date figée)

## Implémenté (déc. 2026)
- Dashboard: sidebar repliable (préférence par appareil), topbar + recherche globale (événements, objectifs, documents, relations, formation, finances, domaines), résumé du jour (événements, santé 7 j, documents sous 30 j, anniversaires 30 j), stats, chronologie (inclut les événements passés), à venir + calendrier, objectifs éditables par contexte, domaines, gouvernance
- Contextes (Personnel/Professionnel/Famille, gérables dans Paramètres)
- Pages: Identité, Relations & foyer, Santé, Finances (totaux, solde, budget par catégorie en barres), Parcours professionnel, Formation, Activités (semaine, totaux, objectif km hebdo), Documents (échéances, signalement, pièces jointes), Événements de vie, Référentiels, Confidentialité (export/import JSON, effacement), Paramètres
- Tests: /app/tests/clerk_test_users.py, /app/auth_testing.md

## Backlog
- P1: interface Clerk en français, séances sans distance, pièces jointes en ligne (object storage) si souhaité
- P2: objectifs liés aux activités, graphiques d'évolution, menu mobile (sidebar masquée sous 768 px)

# TASKS — Système d’accès RFID

État réel du projet, vérifié le 29 novembre 2026. Une tâche n’est marquée
terminée qu’après vérification du code ou du rendu dans le navigateur.

## 1. Socle technique

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 1.1 | Initialiser React + TypeScript + Vite | Terminé | `package.json`, `vite.config.ts`, `tsconfig.json` |
| 1.2 | Installer uniquement les dépendances utiles (React, React DOM, Lucide, Vite, TypeScript) | Terminé | `package.json` |
| 1.3 | Configurer TypeScript strict | Terminé | `npm run typecheck` sans erreur |
| 1.4 | Point d’entrée, `index.html`, polices Inter + Cairo | Terminé | Build Vite |
| 1.5 | Styles modulaires (tokens, base, layout, composants, diagrammes, sections, démo, responsive) | Terminé | `src/styles/` |

## 2. Contenus et données

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 2.1 | Les 15 sections dans l’ordre exact | Terminé | `src/data/sections.ts`, navigation |
| 2.2 | Noms exacts des 4 membres | Terminé | Section 15 + accueil |
| 2.3 | Registre des 11 images et ratios | Terminé | `src/data/images.ts` |
| 2.4 | Fiches composants (rôle, description, emplacement, optionnel) | Terminé | Section 11 |
| 2.5 | Cartes de démonstration avec UID fictifs | Terminé | Section 12 |
| 2.6 | Aucune valeur scientifique ou résultat inventé | Terminé | Mentions « À compléter » et statuts |

## 3. Bilinguisme

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 3.1 | Dictionnaire français complet et typé | Terminé | `src/i18n/fr.ts` |
| 3.2 | Dictionnaire arabe complet, mêmes clés | Terminé | `src/i18n/ar.ts` |
| 3.3 | Provider, hook `useI18n`, interpolation | Terminé | `src/i18n/index.tsx` |
| 3.4 | Bascule FR/AR sans duplication de pages | Terminé | Test navigateur : la section courante est conservée |
| 3.5 | `lang` / `dir` mis à jour, RTL complet | Terminé | Test navigateur : `lang="ar"`, `dir="rtl"` |
| 3.6 | Police Cairo en arabe, Inter en français | Terminé | Styles calculés vérifiés |

## 4. Navigation

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 4.1 | Mode présentation avec Précédent / Suivant | Terminé | Test navigateur |
| 4.2 | Mode exploration avec menu des 15 sections | Terminé | Test navigateur |
| 4.3 | Tiroir mobile + fond assombri | Terminé | Test navigateur à 1000 px et 390 px (ouverture, fond, fermeture) |
| 4.4 | Changement de mode sans perte de section | Terminé | Test navigateur |
| 4.5 | URL `#/section-id` et bouton retour | Terminé | Test navigateur |
| 4.6 | Barre de progression et compteur | Terminé | Vérifié, compteurs forcés en LTR en arabe |

## 5. Sections et diagrammes

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 5.1 | Accueil (visuel, méta, membres, périmètre) | Terminé | Rendu FR + AR |
| 5.2 | Mise en situation | Terminé | Rendu FR + AR |
| 5.3 | Introduction | Terminé | Rendu FR + AR |
| 5.4 | Analyse du besoin | Terminé | Rendu FR + AR |
| 5.5 | Analyse fonctionnelle externe + pieuvre SVG | Terminé | 8 nœuds FP/FC, rendu FR + AR |
| 5.6 | Étude de faisabilité | Terminé | Rendu FR + AR |
| 5.7 | Analyse fonctionnelle interne | Terminé | Tableau + étapes |
| 5.8 | Diagramme FAST SVG | Terminé | 10 nœuds, flèches « Pourquoi / Comment » vérifiées en FR et AR |
| 5.9 | Diagramme SADT SVG | Terminé | 12 nœuds, entrées / contrôles / sorties / mécanismes, FR et AR |
| 5.10 | Chaîne fonctionnelle HTML/CSS | Terminé | 2 chaînes, 6 blocs + action, FR et AR |
| 5.11 | Composants et solutions | Terminé | 9 fiches + 9 emplacements images |
| 5.12 | Principe de fonctionnement + démo | Terminé | 7 étapes, décisions, démo |
| 5.13 | Simulation et programmation | Terminé | Tableau de câblage, code commenté, résultats attendus |
| 5.14 | Conclusion | Terminé | Bilan, limites, améliorations |
| 5.15 | Membres du groupe | Terminé | 4 noms exacts |

## 6. Images

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 6.1 | Dossier `public/IMG/` | Terminé | `.gitkeep` présent |
| 6.2 | Composant `ImageSlot` (chargement, erreur, placeholder, langue) | Terminé | Aucune icône d’image cassée |
| 6.3 | 11 emplacements réservés | Terminé | 1 accueil + 9 composants + 1 Proteus |
| 6.4 | `IMAGES.md` | Terminé | Fichiers, dimensions, états |
| 6.5 | Images réelles | **À faire** | Fichiers `image1.png` à `image11.png` absents |

## 7. Démonstration RFID

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 7.1 | Choix carte autorisée / refusée | Terminé | Test navigateur |
| 7.2 | Lecture simulée et décision | Terminé | Test navigateur |
| 7.3 | LED, buzzer, servomoteur | Terminé | Test autorisé + refusé |
| 7.4 | Mention « simulation uniquement » | Terminé | Texte affiché |
| 7.5 | UID affichés en LTR même en arabe | Terminé | `dir="ltr"` + isolation |

## 8. Qualité et vérifications

| # | Tâche | État | Vérification |
| --- | --- | --- | --- |
| 8.1 | `npm run typecheck` | Terminé | Aucune erreur |
| 8.2 | `npm run build` | Terminé | Build réussi |
| 8.3 | Rendu des 15 sections en français | Terminé | Test navigateur, 0 erreur console |
| 8.4 | Rendu des 15 sections en arabe | Terminé | Test navigateur, 0 erreur console |
| 8.5 | Responsive | Partiel | Vérifié en émulation à 390 × 844 et 360 × 740 px, aucun débordement ; test sur appareil réel à faire (`TODO.md`) |
| 8.6 | Accessibilité de base (libellés, focus, skip link) | Terminé | Un seul `h1`, lien d’évitement, `aria-label`, `aria-pressed`, `aria-live` sur le résultat de la démo |
| 8.7 | `TASKS.md` / `TODO.md` à jour | Terminé | Ce fichier, vérifié le 29 novembre 2026 |
| 8.8 | Démo RFID : réinitialisation | Terminé | Test navigateur : cartes désélectionnées, sorties éteintes, phase « En attente d’une carte » |

## 9. Reste à faire avant la soutenance

Voir `TODO.md`. Les points bloquants sont les images réelles, la simulation
Proteus, le code testé et les données de budget / planning.

# PROJECT_SPEC — Système d’accès RFID

## 1. Objet

Site web de présentation bilingue (français / arabe) du mini-projet **PE —
Projet Encadré · 1STE** intitulé **« Système d’accès RFID »**.

Le site sert de support de soutenance : il présente la démarche d’analyse
fonctionnelle, les solutions techniques envisagées, le principe de
fonctionnement, la simulation et la programmation, sans remplacer le dossier
écrit ni le montage réel.

## 2. Contraintes pédagogiques

- Niveau : 1STE (Sciences et technologies électriques).
- Durée d’exposé visée : 10 à 15 minutes.
- Aucune valeur scientifique, mesure ou performance ne doit être inventée.
- Toute information non disponible est signalée **« À compléter »**.
- Le montage, la simulation et le code sont présentés comme **proposés /
  à vérifier**, jamais comme validés.
- Aucune image générée, aucun portrait fictif.

## 3. Architecture technique

| Élément | Choix |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Icônes | `lucide-react` |
| Routage | Hash routing maison (`#/section-id`), sans dépendance externe |
| Styles | CSS modulaire (tokens, base, layout, composants, diagrammes, sections, démo, responsive) |
| Traductions | Dictionnaires typés `src/i18n/fr.ts` et `src/i18n/ar.ts` |
| Images | `public/IMG/imageN.png` + composant `ImageSlot` |

### Arborescence principale

```
src/
  App.tsx                     shell, routing par hash, modes de navigation
  main.tsx                    point d’entrée
  components/
    layout/                   Header, ExplorationNav, SectionFooter, SiteFooter
    ui/                       ImageSlot, Badge, Callout, InfoCard, DataTable,
                              SectionIntro, DiagramFrame
    diagrams/                 PieuvreDiagram, FastDiagram, SadtDiagram,
                              FunctionalChain
    demo/                     RfidDemo
  data/                       sections, images, composants, cartes, équipe
  i18n/                       fr.ts, ar.ts, provider + hook
  navigation/                 contexte de navigation
  sections/                   15 sections
  styles/                     feuilles CSS
public/IMG/                   images réelles (à fournir)
```

## 4. Sections (ordre exact)

1. Accueil
2. Mise en situation
3. Introduction
4. Analyse du besoin
5. Analyse fonctionnelle externe
6. Étude de faisabilité
7. Analyse fonctionnelle interne
8. Diagramme FAST
9. Diagramme SADT
10. Chaîne fonctionnelle
11. Composants et solutions technologiques
12. Principe de fonctionnement
13. Simulation et programmation
14. Conclusion
15. Membres du groupe

## 5. Navigation

Deux modes coexistent dans la même application :

- **Mode présentation** : boutons Précédent / Suivant en bas de page, progression
  visible dans l’en-tête.
- **Mode exploration** : menu latéral listant les 15 sections ; tiroir sur mobile.

Le changement de mode ne réinitialise ni la section courante ni le contenu. La
section active est reflétée dans l’URL (`#/section-id`).

## 6. Bilinguisme

- Français par défaut (`lang="fr"`, `dir="ltr"`).
- Arabe complet (`lang="ar"`, `dir="rtl"`), police Cairo.
- Un seul arbre de composants : les textes proviennent exclusivement des
  dictionnaires typés.
- Les diagrammes FAST et SADT conservent leur convention technique
  (lecture de gauche à droite) tout en traduisant les libellés.

## 7. Palette

| Rôle | Couleur |
| --- | --- |
| Fond | `#F7F9FC` |
| Surface | `#FFFFFF` |
| Accent | `#155EEF` |
| Bleu profond | `#102A56` |
| Bleu clair | `#EAF2FF` |
| Texte | `#172B4D` |
| Texte secondaire | `#667085` |
| Bordures | `#DCE3ED` |
| Succès | `#16A36A` |
| Avertissement | `#E6A23C` |
| Danger | `#D92D20` |

## 8. Diagrammes

- **Pieuvre** : SVG, système au centre, acteurs FP/FC autour.
- **FAST** : SVG, fonction principale → fonctions techniques → solutions, avec
  lecture « Pourquoi ? / Comment ? ».
- **SADT** : SVG, entrées à gauche, contrôles en haut, sorties à droite,
  mécanismes en bas.
- **Chaîne fonctionnelle** : blocs HTML/CSS, chaîne d’information et chaîne
  d’énergie.

## 9. Démonstration RFID

La section 12 contient une simulation **purement visuelle** :

- choix d’une carte de démonstration (autorisée / refusée) ;
- UID fictifs clairement identifiés ;
- lecture simulée, comparaison, décision ;
- LED verte/rouge, buzzer, angle du servomoteur ;
- mention explicite : aucun matériel réel n’est connecté.

## 10. Contenus marqués « À compléter »

Restent à compléter avant soutenance :

- budget réel et liste d’achat ;
- planning et répartition des tâches ;
- valeurs de mesure (portée, temps de lecture) ;
- captures et résultats de la simulation Proteus ;
- code Arduino testé et validé ;
- photographies réelles des composants et du montage.

## 11. Vérifications

- `npm run typecheck` : OK (aucune erreur).
- `npm run build` : OK (build Vite de production).
- Navigateur, français : les 15 sections s’affichent, aucune erreur console.
- Navigateur, arabe : les 15 sections s’affichent, `lang="ar"` et `dir="rtl"`,
  aucune erreur console.
- Navigation : mode présentation, mode exploration, tiroir, conservation de la
  section lors du changement de langue ou de mode.
- Démonstration RFID : carte autorisée (LED verte, buzzer, servo ouvert) et
  carte refusée (LED rouge, buzzer, servo fermé) vérifiées.
- Images : 11 emplacements réservés, aucun icône d’image cassée.
- Responsive : vérifié à 1000 px (mise en page tablette / tiroir) ; un test sur
  téléphone réel reste à faire (voir `TODO.md`).


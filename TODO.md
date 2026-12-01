# TODO — Système d’accès RFID

Liste des éléments qui restent à fournir ou à valider avant la soutenance.
Le site fonctionne sans eux : les emplacements et mentions « À compléter »
restent visibles.

## Priorité 1 — Bloquant pour la démonstration

- [ ] **Photographier les composants réels** et déposer les fichiers dans
      `public/IMG/` :
      - `image1.png` — vue d’ensemble du système ;
      - `image2.png` — Arduino UNO ;
      - `image3.png` — lecteur RC522 ;
      - `image4.png` — carte / badge RFID ;
      - `image5.png` — servomoteur ;
      - `image6.png` — LED verte ;
      - `image7.png` — LED rouge ;
      - `image8.png` — buzzer ;
      - `image9.png` — alimentation ;
      - `image10.png` — LCD (optionnel).
      Critère : proportions indiquées dans `IMAGES.md`, images nettes, aucun
      portrait fictif.

- [ ] **Réaliser la simulation ISIS Proteus** du montage Arduino + RC522 +
      servomoteur + LED + buzzer.
      Critère : schéma complet, scénario carte autorisée et carte refusée
      observés, capture d’écran déposée en `public/IMG/image11.png`.

- [ ] **Compiler et tester le code Arduino** dans l’IDE avec le matériel réel.
      Critère : téléversement sans erreur, lecture d’UID stable, décision
      correcte, servo à 90° puis retour à 0°, LED et buzzer conformes.
      Mettre à jour le statut « code proposé » dans la section 13.

## Priorité 2 — Données à compléter

- [ ] **Budget réel** : liste d’achat, prix unitaires, total.
      Remplacer les mentions « À compléter (budget et planning) » du CDC.
- [ ] **Planning** : dates, durée des étapes, répartition des tâches entre les
      4 membres.
- [ ] **Mesures** : portée de lecture, temps de lecture, tension / courant
      réellement mesurés. Ne publier que des valeurs mesurées.
- [ ] **Type de carte** utilisé (norme, fréquence, UID réel) et procédure
      d’enregistrement des cartes autorisées.

## Priorité 3 — Finitions du site

- [ ] **Test sur téléphone réel** (largeur 360–430 px) : en-tête, tiroir,
      tableaux, diagrammes, démo.
      Fait en émulation (390 × 844 et 360 × 740 px, sans débordement) ;
      reste à confirmer sur un appareil physique.
- [ ] Vérifier le rendu des images réelles en français **et** en arabe
      (recadrage, netteté, texte alternatif).
- [ ] Relire les traductions arabes avec un locuteur arabophone (terminologie
      technique : UID, SPI, servomoteur, CDC).
- [ ] Vérifier les contrastes des textes secondaires sur les fonds colorés.
- [ ] Relire l’orthographe française (accents, apostrophes, majuscules).

## Priorité 4 — Soutenance

- [ ] Chronométrer l’exposé (10 à 15 minutes) et répartir la parole.
- [ ] Préparer une sauvegarde hors ligne du site (`npm run build` + dossier
      `dist/`) et des images.
- [ ] Prévoir une démonstration de secours si le matériel ou le réseau est
      indisponible (captures + démo intégrée).
- [ ] Mettre à jour `TASKS.md` après chaque élément terminé.

## Rappels de conformité

- Ne pas inventer de résultats, de mesures ou de prix.
- Ne pas présenter le prototype comme validé avant les tests réels.
- Ne pas ajouter de portraits fictifs pour les membres du groupe.
- Conserver les 11 emplacements d’images tant que les fichiers ne sont pas
  fournis.

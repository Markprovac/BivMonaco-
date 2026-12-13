# Monaco BIV V5 — missions terrain

Mise à jour : sauvegarder les corrections JSON V4, puis déposer les fichiers du ZIP de mise à jour à la racine du dépôt existant. Ne pas remplacer data.js, edits.js, le plan, les icônes ou le manifest. Recharger l'application après publication. Le cache V5 est automatiquement installé.

- Début de mission, contrôle de chaque borne (visitée, OK, anomalie, commentaire), horodatage automatique. Le premier contrôle démarre une mission si nécessaire. Fin de mission archive les contrôles. Un seul contrôle par borne et par mission ; un nouveau contrôle de la même borne remplace le précédent.
- Les visites V4 existantes sont reprises dans une mission sans inventer leurs heures. Les corrections V4 conservent leur clé de stockage.
- Position : GPS frais, coordonnées saisies ou point sur la carte avec confirmation. Un point choisi sur la carte n'est pas marqué vérifié par GPS.
- Historique : partage texte (menu Android si disponible, sinon fichier TXT), impression / PDF via la fonction d'impression du navigateur. Les comptes rendus sont privés et restent sur l'appareil. Exporter régulièrement l'historique JSON et les corrections séparément. Aucun envoi automatique sur GitHub.
- Carte OpenStreetMap : Internet nécessaire. Le plan photo hors connexion reste consultable et affiche les visites, mais les contrôles se font sur la page principale. Les coordonnées initiales restent approximatives.
- Les couleurs de la carte principale indiquent l'état de la mission (gris non visitée, vert OK, orange à vérifier, rouge anomalie). Le plan original conserve ses couleurs historiques.

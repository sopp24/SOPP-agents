# SPANIEL

Compagnon de séjour centré sur le week-end parisien du **11 au 13 décembre 2026**.

## Fonctionnalités

- Carte interactive Leaflet avec fond sombre ou clair, repères numérotés et zones de balade.
- Trois journées sélectionnables, chacune avec ses propres arrêts et son itinéraire.
- Calendrier quotidien vertical : horaire, lieu, note pratique, sélection sur la carte et état « visité ».
- Sélection indépendante des arrêts à conserver sur le trajet.
- Géolocalisation activée uniquement après action et autorisation dans le navigateur.
- Détection d’un éloignement du parcours après plusieurs positions GPS suffisamment précises, uniquement le jour de l’étape sélectionnée.
- Bouton de recalcul manuel depuis la position vers les prochaines étapes. Le recalcul conserve l’ordre du programme et les ruptures de transport (métro / bateau).
- Mode automatique sombre / clair (selon les préférences de l’appareil), avec choix manuel.
- Interface responsive et installable en PWA.
- État des sélections et du thème mémorisé localement sur l’appareil.

## Parcours intégrés

### Vendredi 11 décembre
Hôtel Léonard de Vinci → Le Départ Saint-Michel → Notre-Dame → déjeuner dans le secteur de l’Île de la Cité → 59 Rivoli → photomaton, 14 rue Portefoin → Marais (Francs-Bourgeois / place des Vosges) → hôtel → dîner et Théâtre des Mathurins.

### Samedi 12 décembre
Hôtel → Cédric Grolet Opéra → secteur Opéra → place de la Madeleine → marché de Noël des Champs-Élysées → verre rue de Ponthieu. À partir de 18 h : transfert vers la Samaritaine, Louvre, place Vendôme, rue de la Paix, Opéra Garnier, Galeries Lafayette puis Printemps Haussmann. Le marché des Champs-Élysées est annoncé du 22 novembre 2026 au 4 janvier 2027 ; la Magie de Noël des Tuileries est également annoncée du 14 novembre 2026 au 3 janvier 2027, à proximité de la Concorde.

### Dimanche 13 décembre
Hôtel → brunch Moka Ponthieu → temps libre dans le secteur Ponthieu / Champs-Élysées → Port de la Conférence → croisière → Trocadéro et scintillement de la Tour Eiffel à 18 h → dîner → hôtel et gare.

Les lieux dont le programme initial ne donne pas une adresse précise (déjeuner, dîner, Starbucks, marché de Noël, zones de boutiques) sont représentés par un point indicatif ou une zone, pas comme une réservation ou une adresse confirmée.

## Cartographie et navigation

- **Carte :** Leaflet, chargé depuis les ressources locales de PEPPER.
- **Fond cartographique :** OpenStreetMap en clair, CARTO en sombre.
- **Calcul des trajets :** services publics OSRM compatibles avec les profils piéton, vélo et voiture. Si le service ne répond pas, l’application affiche une estimation directe en pointillés, explicitement signalée comme approximative.
- **GPS :** navigateur uniquement, avec autorisation préalable. Les coordonnées de la position courante sont envoyées au service de calcul OSRM uniquement lorsqu’un recalcul est demandé. Elles ne sont pas enregistrées dans la sauvegarde locale de SPANIEL.
- **Détour :** seuil indicatif de 85 m, ajusté selon la précision GPS, confirmé par deux positions successives. Le site affiche alors une alerte ; il ne recalcule pas sans appui sur le bouton.

Les temps de trajet calculés dépendent du réseau disponible, du profil choisi et des conditions réelles. Le tracé de la croisière sur la Seine n’est pas simulé.

## Sources de vérification des lieux et horaires

- [Hôtel Léonard de Vinci – adresse, 22 rue des Trois Bornes](https://www.hotelleonarddevinci75011.com/)
- [Cédric Grolet Opéra – adresse officielle](https://cedric-grolet.com/opera/edito/notre-maison)
- [Salon de thé Cédric Grolet – horaires et réservation obligatoire](https://support.cedric-grolet.com/hc/fr/articles/14613693022492-Heures-d-ouverture-des-Salons-de-Th%C3%A9-Cedric-Grolet)
- [59 Rivoli – adresse et horaires](https://59rivoli.org/contact/)
- [Moka – rue de Ponthieu, 44 rue de Ponthieu](https://specialtycoffee.paris/fr/shops/moka-rue-de-ponthieu)
- [Samaritaine – adresse et horaires officiels (samedi : 10 h–20 h)](https://www.samaritaine.com/fr/planifiez-votre-visite/)
- [Galeries Lafayette Haussmann – horaires du 12 décembre 2026 (10 h–20 h 30)](https://haussmann.galerieslafayette.com/en/plan-my-visit)
- [Printemps Haussmann – adresse et horaires (samedi : 10 h–20 h 30)](https://www.printemps.com/fr/fr/printemps-paris-haussmann)
- [Théâtre des Mathurins – informations pratiques et adresse](https://www.theatredesmathurins.com/infos-pratiques/)
- [Ville de Paris – Marché de Noël des Champs-Élysées et marchés de Noël 2026](https://www.paris.fr/evenements/marches-de-noel-2026-le-calendrier-complet-126813)
- [Ville de Paris – Magie de Noël des Tuileries 2026](https://www.paris.fr/evenements/edition-2026-de-la-magie-de-noel-des-tuileries-127134)

Les adresses des principaux points ont été recoupées avec les sites des établissements ou des fiches de lieux. Les coordonnées affichées dans la première version sont des repères cartographiques indicatifs ; le GPS et le moteur de routage affinent le chemin sur le réseau disponible.

## Lancement local

Ouvrir `index.html` depuis un serveur local ou une URL HTTPS. La géolocalisation navigateur ne fonctionne pas de façon fiable en HTTP non sécurisé. Pour l’accès intégré, SPANIEL est référencé dans [SOPP Agents](https://sopp24.github.io/SOPP-agents/).

## Licence et attribution

Leaflet, OpenStreetMap, CARTO et OSRM restent soumis à leurs licences et conditions d’utilisation. Les fonds et calculs de trajet dépendent de services tiers, susceptibles d’être soumis à des limites de débit et de disponibilité.

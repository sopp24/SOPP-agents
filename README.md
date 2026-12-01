# SOPP Agents

Bibliothèque personnelle des applications web développées par Adam Soppelsa.

## Applications référencées

- **ActuSUP** — veille des communicants, articles de médias francophones, recherche, filtres et baromètre des sujets.
- **Cocon-S-mantique-Studcorp** — carte mentale éditoriale STUDCORP : blog, mots-clés, pages et articles.
- **DRESSOPP** — assistant personnel de style : découverte de vêtements, apprentissage des préférences, garde-robe et tenues inspirées du tableau Pinterest `mode`.
- **G.E.N.I.S** — assistant personnel web installable, conversation vocale et textuelle, mémoire locale et outils IA.
- **ITSoppSTUDCORP** — cartes mentales interactives EcoSTUD et MediSTUD autour de la mobilité étudiante.
- **PEPPER** — compagnon de voyage autonome : hébergement, billets et trajets train / avion / voiture, marges d’arrivée, itinéraire, activités à cocher, météo et budget. [Application](https://sopp24.github.io/PEPPER/) · [Dépôt dédié](https://github.com/sopp24/PEPPER). PIMI est piloté depuis ChatGPT ; les données restent locales.
- **RugbyXVNews** — média consacré au rugby français et international : actualités, centre de match, calendriers, classements, articles, galerie et podcasts. [Application](https://sopp24.github.io/RugbyXVNews/) · [Dépôt dédié](https://github.com/sopp24/RugbyXVNews).
- **SOPP-Language** — interprète multilingue avec traduction orale, conversation, texte et documents.

La bibliothèque et la recherche affichent ces huit applications dans le même ordre alphabétique.

## Bouton de retour partagé

Les applications qui affichent le bouton de retour vers SOPP Agents utilisent le script commun `sopp-home-float.js`. Il s'active lorsque l'application est ouverte avec le paramètre `?from=sopp-agents`. Un clic normal renvoie vers le hub ; un appui maintenu pendant 2 secondes permet de déplacer le bouton. Sa position est mémorisée localement et reste dans les limites de la fenêtre. Le bouton existant conserve son apparence et son logo.

Pour l'intégrer dans une application, ajouter le lien portant la classe `.sopp-home-float` et charger le script commun :

```html
<script src="https://sopp24.github.io/SOPP-agents/sopp-home-float.js" defer></script>
```

## Verrouillage

L'accès à la bibliothèque est protégé par un code d'accès (une fois par appareil) puis par Face ID, Touch ID ou Windows Hello ; les applications ActuSUP, DRESSOPP, G.E.N.I.S, PEPPER, RugbyXVNews et SOPP-Language ne s'ouvrent qu'à travers SOPP Agents. Détails, limites et mise en service du serveur d'authentification : [SECURITY.md](SECURITY.md) et [cloudflare-auth/README.md](cloudflare-auth/README.md).

## Développement

Le site est statique et ne nécessite aucune compilation JavaScript. Les fichiers principaux sont `index.html`, `styles.css` et `app.js`. Le fond est un SVG créé pour le site (`assets/chrome-wave.svg`) afin de rester net sur les écrans haute définition.

Le symbole de marque utilisé dans l'en-tête est conservé dans `assets/brand-mark.webp` ; le logo LinkedIn fourni est dans `assets/linkedin.webp`.

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy-pages.yml` publie le contenu du dépôt sur GitHub Pages à chaque push sur `main`, et peut aussi être lancé manuellement depuis l'onglet **Actions**.

**Activation initiale requise une seule fois :** dans le dépôt, ouvre Settings → Pages, puis dans Build and deployment sélectionne **GitHub Actions** comme Source et enregistre.

Adresse du site : https://sopp24.github.io/SOPP-agents/.

## Recherche

La recherche accepte les noms, catégories et mots-clés, ignore les accents et permet la navigation au clavier : ⌘ K / Ctrl K, flèches, Entrée et Échap.

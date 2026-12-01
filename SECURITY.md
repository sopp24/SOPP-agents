# Sécurité et verrouillage d'accès

## Ce que le verrou fait

- SOPP Agents est protégé par **Face ID** (téléphone), **Touch ID** (Mac) ou **Windows Hello** (PC) via WebAuthn, **et** par un **code d'accès** que toi seul connais.
- **Première ouverture sur un appareil :** il faut saisir le code d'accès (20 caractères, `XXXX-XXXX-XXXX-XXXX-XXXX`). Il sert à déchiffrer, sur cet appareil, une clé de signature qui y est ensuite conservée sous une forme **non exportable** (IndexedDB). Le code n'est plus demandé sur cet appareil. Sans ce code, personne ne peut activer le verrou biométrique ni obtenir de jeton.
- Une fois déverrouillé (code + biométrie), le hub fabrique un **jeton signé** (ECDSA P-256, valable 8 h) et ouvre l'application avec ce jeton dans le **fragment d'URL** (`#sopp-access=…`, jamais envoyé au serveur). Chaque application verrouillée (`sopp-gate.js`) vérifie la signature avec la **clé publique** du propriétaire, efface le jeton de l'adresse, puis se déverrouille. Sans jeton valide, elle affiche un écran « Ouvrir SOPP Agents ». Un jeton ne peut pas être fabriqué sans la clé de signature.
- L'accès expire après 30 minutes d'inactivité et au plus tard à l'échéance du jeton.
- Applications verrouillées : DRESSOPP, G.E.N.I.S, MEUST (incluse dans ce dépôt), PEPPER, RugbyXVNews, SOPP-Language. Cocon Sémantique, ITSoppSTUDCORP et « Veille hebdomadaire » (hébergée sur un autre compte GitHub) ne sont pas verrouillées.

## Le secret : rien d'exploitable n'est dans le dépôt

- Le **code d'accès** n'est écrit dans aucun fichier. Il n'est connu que de toi.
- `access.json` contient la clé de signature **chiffrée** (PBKDF2-SHA-256, 1 000 000 d'itérations, puis AES-256-GCM) et la clé publique. Avec un code de 100 bits d'entropie, la retrouver par force brute est impossible en pratique.
- La clé privée biométrique (WebAuthn) ne quitte jamais l'appareil (puce sécurisée / trousseau). Le navigateur ne garde que l'identifiant public de la passkey.
- Un identifiant utilisateur **aléatoire par appareil** évite que le trousseau iCloud écrase la passkey Face ID de l'iPhone avec celle du Mac (et inversement).
- Les secrets du Worker optionnel (`ENROLLMENT_SECRET`, `SESSION_SECRET`) sont des **secrets Cloudflare**, jamais dans GitHub.

### Changer le code d'accès

```bash
SOPP_ACCESS_OLD="XXXX-XXXX-XXXX-XXXX-XXXX" node scripts/access-key.mjs rewrap
```

Le script affiche le nouveau code et réécrit `access.json` en conservant la même paire de clés : les applications n'ont rien à mettre à jour. Publie ensuite `access.json`. Les appareils déjà activés continuent de fonctionner.

Si tu perds le code, `node scripts/access-key.mjs init` crée un nouveau code **et** une nouvelle paire de clés ; il faut alors copier la clé publique affichée dans la constante `OWNER_PUBLIC_KEY` de `sopp-gate.js` de chaque application verrouillée, puis republier.

## Limite à connaître : un dépôt public est lisible

Le dépôt et le site sont des fichiers statiques **publics** : n'importe qui peut lire le code ou le cloner, et un verrou écrit en JavaScript côté navigateur peut être contourné par quelqu'un qui le désactive dans sa propre copie. Ce verrou empêche l'usage des applications hébergées en dehors de SOPP Agents (aucun jeton ne peut être fabriqué sans le code d'accès) ; il **n'empêche pas** la lecture ni la copie du code.

Pour rendre le contenu réellement inaccessible :

1. Passe les dépôts en **privé** (Settings → General → Danger Zone → Change visibility).
2. Sers les applications derrière un service authentifié (par exemple Cloudflare Pages + Cloudflare Access, ou un Worker qui lit les dépôts privés et vérifie le jeton du Worker `sopp-agents-auth`). GitHub Pages ne sert pas un dépôt privé sur les offres gratuites.
3. Active le mode serveur (voir `cloudflare-auth/README.md`).

Tant que ces étapes ne sont pas faites, considère le contenu comme public.

# Cogitator · Dawn of War IV build orders

Une petite web app (tout tient dans `index.html`, plus les images et les statistiques à côté) pour importer des build orders de **Warhammer 40,000: Dawn of War IV** et les suivre en direct pendant un match : chrono, étape en cours surlignée, confirmations, notes de match et journal.

*A single-file web app to import Dawn of War IV build orders and follow them live during a match. English below.*

---

## Français

### Ce que fait l'appli

- **Accueil** : les 3 builds joués le plus récemment, puis les 4 factions (Space Marines, Orks, Nécrons, Adeptus Mechanicus). Glisse un build récent vers la droite pour le retirer de cette liste (il reste dans l'appli ; « Annuler » le remet).
- **17 builds par défaut** : les 4 guides de [metabot.gg](https://metabot.gg/en/dawn-of-war-4/guides) (un par faction) et 13 builds de la communauté [dow4builds.win](https://dow4builds.win/builds), avec leur auteur et un lien vers la page d'origine. Les 4 autres builds de dow4builds.win sont les mêmes guides metabot.gg, donc pas en double.
- **Page d'une faction** : appuie longuement sur un build puis glisse-le pour changer l'ordre (gardé sur cet appareil). Le crayon à côté de la recherche ouvre le mode modification :
  - à gauche, l'**étoile** met un build en favori : les favoris restent en haut de la liste, séparés des autres builds par une ligne ;
  - la poignée **≡** (à gauche aussi) déplace le build, et toucher le titre le renomme ;
  - à droite, l'**œil** cache le build (appuie 2 fois). En mode modification, le bouton œil barré à côté du crayon montre les builds cachés, avec un bouton « Montrer » pour chacun ;
  - sous l'œil, le **X** supprime le build (appuie 2 fois ; « Annuler » le remet). Un build supprimé va dans **Paramètres → Données → Builds supprimés**, d'où tu peux le restaurer ;
  - « Plus récents en premier » remet l'ordre automatique.

  Le texte de cette page ne se sélectionne pas.
- **Ajouter un build** (bouton en haut à droite) :
  - importer un fichier (`.json`, `.txt`, `.md`, sauvegarde de l'appli) ;
  - coller du texte : le format est détecté tout seul (tableau metabot.gg, « Copy as text » de dow4builds.win, liste numérotée ou simple, JSON) ;
  - le taper à la main dans l'éditeur ;
  - **copier le prompt IA** : on le colle dans ChatGPT, Claude ou Gemini avec un build de n'importe quel site, puis on colle la réponse dans « Coller du texte ».
- **Jouer un build** : le chrono attend que tu cliques sur **Lancer le match** (ou Espace) au moment où la partie démarre. Deux modes :
  - **Confirmer** : un bouton ✓ par ligne pour dire « c'est construit ». L'appli note ton avance ou ton retard ;
  - **Chrono** : l'appli suit le temps et considère chaque étape comme faite.
- Pendant le match, un grand bouton Lancer / Pause / Reprendre qui ne change pas de taille, et en dessous : annuler la dernière étape, recommencer, terminer le match et plein écran.
- Taille des lignes : bouton **Aa** en match (A− / A+ et « Taille par défaut »), ou dans les paramètres.
- La flèche ← (bouton à la couleur du thème, en haut à gauche du lecteur) le quitte sans arrêter le match : une barre en haut des autres pages montre le chrono, avec **Revenir** et un **X** pour fermer le build (appuie 2 fois).
- **Modifier pendant un match** : le bouton crayon (à droite du son) affiche les temps dans des cases et les unités / bâtiments avec une bordure. Tape un autre temps (par ex. `1:30` ou `130`) et l'ordre du build suit ; touche une unité ou un bâtiment pour en choisir un autre (le coût et le bâtiment de production suivent) ou retirer l'étape. Possible avant de lancer le match, en pause ou après, pas pendant que le chrono tourne. Les changements ne valent que pour ce match : en terminant le match ou en fermant le build, tu choisis de **mettre à jour le build**, de l'**enregistrer comme nouveau build** ou de **ne rien garder**.
- Sur la page d'un build à deux colonnes de timings (« Revenu de base » / « Avec 2 points + 1 nœud »), une courte explication sous le choix. Son **X** (appuie 2 fois) la masque pour tous les builds ; Paramètres → Suivi en direct la remet.
- Signal avant chaque étape (bip ou voix), écran gardé allumé pendant le match.
- **Notes rapides** pendant le match (touche N), puis un **rapport de fin de match** (résultat, adversaire, carte, notes) qui va dans le **Journal**.
- **Paramètres** : anglais (par défaut) ou français, images des unités et des bâtiments de production, mode de suivi, taille des lignes, thème (couleur de la faction par défaut, ou tes propres couleurs, y compris la couleur de la ligne en cours), sons, sauvegarde.
- **Partager un build** avec tes amis : bouton « Partager / exporter » → lien de partage, texte ou fichier JSON.
- **Codex** (bouton à côté de « Importer » sur la page d'une faction) : toutes les unités, commandants, bâtiments, améliorations et recherches de la faction, avec image, coût, temps de production et, pour chacun, les statistiques (PV, armure, vitesse…), les dégâts par type de cible, les armes, les capacités, l'équipement, les paliers, ce que le bâtiment produit ou recherche et les contres. Touche l'image pour la changer. Dans la page d'un build, toucher l'icône d'une étape ouvre sa fiche du Codex.
- **Appli installable**, en plein écran, qui marche aussi sans Internet (voir plus bas).

### Mettre l'appli en ligne avec GitHub Pages

1. Mets les fichiers du dépôt (`index.html`, `codex.json`, `sw.js`, `manifest.webmanifest`, dossiers `img/` et `icons/`) sur la branche `main`. Le travail est sur la branche `claude/kind-archimedes-6deyio` : fusionne-la dans `main` avec une Pull Request, ou choisis directement cette branche à l'étape 3.
2. Sur GitHub, ouvre le dépôt → **Settings** → **Pages**.
3. Sous **Build and deployment**, choisis **Source : Deploy from a branch**, puis la branche `main` (ou l'autre) et le dossier **/ (root)**, puis **Save**.
4. Après une minute environ, l'appli est en ligne à `https://<ton-utilisateur>.github.io/<nom-du-dépôt>/`, ici `https://smacsmac.github.io/dow/`.

> **Dépôt privé :** avec un compte GitHub gratuit, GitHub Pages ne marche que pour un dépôt **public**. Rends le dépôt public (**Settings → General → Danger Zone → Change visibility**) ou prends un abonnement GitHub Pro. Le site publié est de toute façon visible par toute personne qui a le lien.

### Installer l'appli (plein écran)

Ouvre le site hébergé (`https://…`), puis :

- **Android, ordinateur (Chrome, Edge)** : **Paramètres → Application → Installer**, ou le menu du navigateur → « Installer l'application ». L'appli s'ouvre alors en plein écran depuis l'écran d'accueil ou le bureau.
- **iPhone / iPad** : dans Safari, bouton **Partager** → **Sur l'écran d'accueil**.
- Sans installer : **Paramètres → Application → Plein écran**, le bouton plein écran du lecteur, ou la touche **F** pendant un match.
- **Boutons d'Android** (Paramètres → Application, sur Android) : garde visibles les boutons du bas (retour, accueil, applis récentes). L'appli installée garde le mode choisi au moment de l'installation : si elle a été installée en plein écran, Android cache ses boutons (ils ne reviennent qu'en glissant du bas), même avec l'option. Paramètres → Application affiche le mode de l'appli installée et, s'il ne correspond pas à l'option, les étapes :
  1. désinstalle l'appli (appui long sur son icône → Désinstaller) ;
  2. ouvre le site dans Chrome, avec l'option activée ;
  3. Paramètres → Application → Installer.

  Chrome peut aussi mettre l'appli à jour tout seul au bout de quelques jours.

Une fois chargée une première fois, l'appli (et le Codex) s'ouvre aussi sans Internet.

### Sans hébergement

Télécharge le dépôt (bouton **Code → Download ZIP**) et ouvre `index.html` dans ton navigateur (double-clic). Presque tout marche ; les liens de partage, l'installation et les images hors ligne ont besoin d'une adresse `https://`, et certains navigateurs bloquent alors le chargement des statistiques du Codex. Utilise alors « Copier en texte » ou le fichier JSON.

### Importer un build

| Source | Comment faire |
| --- | --- |
| **metabot.gg** | Sélectionne le tableau du build sur la page du guide, copie-le et colle-le. Les deux colonnes de temps (par ex. *Base* / *+Eco*) sont gardées, et tu peux passer de l'une à l'autre pendant le match. |
| **dow4builds.win** | Bouton **Copy as text** sur la page du build, puis colle le texte. |
| **Autre site, vidéo, notes** | Une ligne par étape, par exemple `0:40 Intercessor Squad x2 (400 req)`. Les temps, quantités et coûts sont reconnus. |
| **N'importe quoi d'autre** | **Copier le prompt IA**, donne-le à une IA avec le build, colle la réponse. |
| **Fichier** | `.json` (format de l'appli ou sauvegarde), `.txt`, `.md`. Tu peux aussi le glisser-déposer dans la fenêtre d'import. |

Avant d'enregistrer, l'appli affiche un aperçu avec la faction détectée et des avertissements (temps manquants, étapes non reconnues). **Vérifier dans l'éditeur** permet de corriger avant d'enregistrer.

### Images

- Les images des unités, des bâtiments et des factions sont dans le dossier `img/` du dépôt (copiées de metabot.gg, environ 1,4 Mo). Si une image manque, l'appli essaie metabot.gg, puis affiche des initiales ou un emblème dessiné.
- **Images hors ligne** : **Paramètres → Application → Télécharger les images** enregistre les 179 images (environ 1,4 Mo) dans le stockage du navigateur, sur ton appareil. Elles s'affichent alors même sans Internet ou si le site ne répond pas. **Supprimer les images hors ligne** libère cet espace.
- **Tes propres images** : touche l'image de la faction sur sa page (ou dans le Codex), touche l'image d'une unité ou d'un bâtiment dans sa fiche du Codex, ou passe par **Paramètres → Images**. Choisis un fichier (il est réduit et gardé dans le navigateur) ou colle une adresse d'image.
- On peut tout désactiver dans les paramètres (images des unités, bâtiments de production, images du jeu).

### Raccourcis clavier pendant un match

| Touche | Action |
| --- | --- |
| Espace / Entrée | Lancer le match, puis confirmer l'étape en cours |
| Retour arrière / U | Annuler la dernière confirmation |
| P | Pause / reprise |
| + / − | Lignes plus grandes / plus petites |
| ← / → | Décaler le chrono d'1 s (Maj : 5 s) |
| N | Note rapide |
| Échap | Revenir au build (le match continue) |

### Où sont mes données ?

Tout reste **dans ton navigateur** (localStorage) : builds, journal, images, réglages. Rien n'est envoyé ailleurs. Chaque appareil et chaque navigateur a ses propres données. Pour changer d'appareil ou faire une copie : **Paramètres → Données → Exporter une sauvegarde**, puis **Importer une sauvegarde** sur l'autre appareil.

Les builds supprimés restent dans **Paramètres → Données → Builds supprimés** : restaure-les un par un avec « Restaurer », ou tous avec « Tout restaurer ». Un build restauré revient à sa place dans la liste de sa faction.

### Format JSON

Le format de l'appli (`dow4-build-order`) est décrit en entier dans le prompt IA (bouton **Voir le prompt** dans la fenêtre d'import). Exemple court :

```json
{
  "format": "dow4-build-order",
  "version": 1,
  "name": "Barracks first into Captain",
  "faction": "space_marines",
  "matchup": "SM v X",
  "steps": [
    { "time": "0:00", "action": "Chapel Barracks", "type": "building", "cost": { "req": 200 } },
    { "time": "0:39", "action": "Intercessor Squad", "type": "unit", "cost": { "req": 400 } },
    { "time": "4:42", "action": "Captain", "type": "hero", "cost": { "req": 350, "power": 30 }, "note": "Long-range commander" }
  ]
}
```

`faction` : `space_marines`, `orks`, `necrons` ou `adeptus_mechanicus`. `type` : `unit`, `hero`, `building`, `upgrade`, `research` ou `other`. Coûts : `req`, `power`, `waaagh`, `dominion`.

### Crédits

Projet de fans, sans lien avec Games Workshop, Relic Entertainment, metabot.gg ou dow4builds.win. Warhammer 40,000 et Dawn of War sont des marques de leurs propriétaires. Les builds par défaut, les images (© Games Workshop / Relic Entertainment) et les statistiques du Codex (`codex.json`, version du jeu 7037.119288) viennent de [metabot.gg](https://metabot.gg/en/dawn-of-war-4/guides) (guides de Dakota Chinnick). Le format texte suit celui de [dow4builds.win](https://dow4builds.win), d'où viennent aussi 13 builds par défaut (auteurs : DoW4Builds, LaNole, guy4546b).

---

## English

### Features

- **Home**: your 3 most recently played builds, then the 4 factions (Space Marines, Orks, Necrons, Adeptus Mechanicus). Swipe a recent build to the right to remove it from that list (it stays in the app; "Undo" puts it back).
- **17 default builds**: the 4 [metabot.gg](https://metabot.gg/en/dawn-of-war-4/guides) guides (one per faction) and 13 community builds from [dow4builds.win](https://dow4builds.win/builds), with their author and a link to the original page. The 4 other dow4builds.win builds are the same metabot.gg guides, so they are not added twice.
- **Faction page**: long-press a build, then drag it to change the order (kept on this device). The pencil next to the search opens edit mode:
  - on the left, the **star** marks a build as a favourite: favourites stay at the top of the list, with a line between them and the other builds;
  - the **≡** handle (also on the left) moves the build, and tapping the title renames it;
  - on the right, the **eye** hides the build (tap twice). In edit mode, the crossed-out eye button next to the pencil shows the hidden builds, each with a "Show" button;
  - under the eye, the **X** deletes the build (tap twice; "Undo" puts it back). A deleted build goes to **Settings → Data → Deleted builds**, where you can restore it;
  - "Most recent first" goes back to the automatic order.

  Text on this page can't be selected.
- **Add build** (top right): import a file, paste text (metabot.gg tables, dow4builds.win "Copy as text", numbered or plain lists and JSON are detected automatically), type it in, or **copy the AI prompt** to convert a build from any other source with ChatGPT, Claude or Gemini.
- **Play a build**: the timer waits for **Start match** (or Space) when the game starts. In **Confirm** mode you tick each step and see how early or late you are. In **Timer** mode the app follows the clock and assumes each step is done.
- During a match: one big Start / Pause / Resume button that keeps its size, with undo, restart, end match and full screen below it. Row size is behind the **Aa** button (A− / A+, "Use as default size"). The ← arrow (a theme-coloured button, top left) leaves the player without stopping the match; the bar shown at the top of other pages has **Return** and an **X** that closes the build (tap it twice).
- **Edit during a match**: the pencil button (right of the sound button) puts times in boxes and gives units / buildings a border. Type another time (for example `1:30` or `130`) and the build order follows; tap a unit or building to pick another one (cost and production building follow) or to remove the step. It works before the match starts, while paused or after it, not while the clock runs. Changes are for this match only: when you end the match or close the build, choose **Update the build**, **Save as a new build** or **Keep nothing**.
- On a build page with two timing columns ("Base income" / "With 2 points + 1 node"), a short explanation sits under the choice. Its **X** (tap twice) hides it for every build; Settings → Live tracking brings it back.
- Row size can also be set in Settings. There are beep or voice cues before each step, and the screen stays awake during a match.
- **Quick notes** during the match (N key), then an **end-of-match report** (result, opponent, map, notes) saved to the **Journal**.
- **Settings**: English (default) or French, unit and production-building pictures, tracking mode, row size, theme (faction colors by default, or your own colors including the current-row highlight), sound, backups.
- **Share** a build with a link, as text or as a JSON file.
- **Codex** (button next to "Import" on a faction page): every unit, commander, building, upgrade and research of the faction, with picture, cost, build time and, for each one, stats (HP, armour, speed…), damage by target type, weapons, abilities, wargear, tiers, what a building produces or researches, and counters. Tap the picture to change it. On a build page, tapping a step icon opens its Codex entry.
- **Installable app**, full screen, that also works offline (see below).

### Hosting on GitHub Pages

1. Get the files (`index.html`, `codex.json`, `sw.js`, `manifest.webmanifest`, `img/`, `icons/`) onto `main`: merge the `claude/kind-archimedes-6deyio` branch with a pull request, or pick that branch in step 3.
2. Open the repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Source: Deploy from a branch**, the branch and the **/ (root)** folder, then **Save**.
4. After about a minute the app is live at `https://<user>.github.io/<repository>/`.

> **Private repository:** on a free GitHub plan, Pages only works for **public** repositories. Make the repository public or use GitHub Pro. A published site can be opened by anyone who has the link.

You can also just open `index.html` locally. Everything works except share links, installing and offline pictures, which need an `https://` address.

### Installing (full screen)

On the hosted site: **Settings → App → Install** (Android, Chrome or Edge on a computer), or **Share → Add to Home Screen** in Safari on iPhone / iPad. The app then opens full screen. Without installing, use **Settings → App → Full screen** or the **F** key during a match. Once loaded, the app and the Codex also open without internet.

**Android buttons** (Settings → App, on Android) keeps Android's bottom buttons (back, home, recent apps) visible. The installed app keeps the mode it was installed with: if it was installed full screen, Android hides its buttons (they only come back when you swipe up from the bottom), even with the option on. Settings → App shows the installed app's mode and, when it doesn't match the option, the steps:

1. Uninstall the app (long-press its icon → Uninstall).
2. Open the site in Chrome, with the option on.
3. Settings → App → Install.

Chrome can also update the app by itself after a few days.

### Images

Unit, building and faction pictures are in the `img/` folder (copied from metabot.gg, about 1.4 MB); if one is missing the app tries metabot.gg, then shows initials or an emblem. **Settings → App → Download the pictures** keeps all 179 pictures (about 1.4 MB) in the browser storage on your device so they show offline or if the site is down, and **Delete offline pictures** frees that space. You can use your own pictures (tap the faction picture on its page or in the Codex, tap a picture in a Codex entry, or **Settings → Images**), and you can turn pictures off.

### Data

Everything is stored in your browser (localStorage) and nothing is sent anywhere. Use **Settings → Data → Export backup** to back up your builds or move them to another device.

Deleted builds stay in **Settings → Data → Deleted builds**: restore them one at a time with "Restore", or all at once with "Restore all". A restored build goes back to its place in its faction's list.

### Credits

Fan-made, not affiliated with Games Workshop, Relic Entertainment, metabot.gg or dow4builds.win. Warhammer 40,000 and Dawn of War are trademarks of their respective owners. Default builds, pictures (© Games Workshop / Relic Entertainment) and Codex stats (`codex.json`, game build 7037.119288) come from [metabot.gg](https://metabot.gg/en/dawn-of-war-4/guides) (guides by Dakota Chinnick). The text format follows [dow4builds.win](https://dow4builds.win), which is also where 13 of the default builds come from (authors: DoW4Builds, LaNole, guy4546b).

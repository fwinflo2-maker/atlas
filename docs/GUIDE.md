# Guide d'Atlas

## Les adresses

Le dossier `pages` dessine le site.

| Fichier | Rôle |
| --- | --- |
| `page.fe` | la page de ce dossier : une fonction `page(demande)` |
| `route.fe` | une adresse pour les programmes : `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `cadre.fe` | entoure les pages du dossier et de ses sous-dossiers : `cadre(demande, contenu)` |
| `garde.fe` | décide qui entre : `garde(demande, suite)` |
| `introuvable.fe`, `erreur.fe` | à la racine de `pages` : les pages 404 et 500 |

| Dossier | Adresse |
| --- | --- |
| `pages/blog/[nom]` | `/blog/awa` : `page(demande, nom)` |
| `pages/docs/[...reste]` | `/docs/a/b` : `reste` vaut `["a", "b"]` |
| `pages/(compte)/profil` | `/profil` : les parenthèses rangent sans changer l'adresse |

Une adresse fixe passe avant une adresse variable. `feron atlas routes` les montre toutes.

## Écrire du HTML

Chaque élément est une fonction. Ses valeurs sont du contenu, ses noms des attributs.

```python
depuis atlas importer bloc, lien, titre1

bloc(titre1("Bonjour"), lien("Le blog", "/blog"), classe="carte")
```

Un texte s'affiche toujours tel quel : un `<script>` tapé par un visiteur reste un texte. `brut(html)` fait exception ; n'y mettez jamais ce qu'un visiteur a écrit. `balise("details", …)` donne les éléments qui n'ont pas leur fonction.

`Page(contenu, titre=…, description=…, image=…, code=…)` ajoute ce qui va avec la page. `Envoi(contenu, code=…, genre=…, entêtes=…)` rend autre chose que du HTML.

## La demande

| Attribut | Contenu |
| --- | --- |
| `demande.paramètres` | `/recherche?mot=feron` donne `{"mot": "feron"}` |
| `demande.champs` | ce qu'un formulaire a envoyé |
| `demande.json()` | un corps en JSON |
| `demande.session` | un dictionnaire gardé trente jours, dans un cookie signé |
| `demande.cookies`, `demande.entêtes` | ce que le navigateur a joint |
| `demande.données` | libre : une garde y pose ce que la page lira |

`introuvable()` et `rediriger("/ailleurs")` arrêtent la page, d'où qu'on les appelle.

Le visiteur peut lire sa session, mais pas la changer. N'y mettez pas de secret.

## Formulaires

```python
depuis atlas importer action, bouton, champ, formulaire, rediriger


@action
fonction entrer(demande):
    demande.session["nom"] = demande.champs["nom"]
    rediriger("/")


fonction page(demande):
    retourner formulaire(entrer, champ("nom", "Votre nom"), bouton("Entrer"))
```

Seule une fonction marquée `@action` peut être appelée par un formulaire. Sans valeur rendue, le visiteur revient sur la page, et la recharger n'envoie rien deux fois.

## Composants vivants

```python
depuis atlas importer Vivant, bouton


classe Compteur hérite de Vivant:
    événements = ["plus"]

    fonction __créer__(soi):
        soi.nombre = 0

    fonction plus(soi):
        soi.nombre += 1

    fonction rendu(soi):
        retourner bouton(soi.nombre, clic="plus")
```

`clic`, `saisie` et `envoi` nomment la méthode à appeler. `clic=("choisir", 3)` lui donne une valeur ; `saisie` lui donne le texte tapé, et `envoi` les champs du formulaire. Seules les méthodes citées dans `événements` s'appellent depuis le navigateur.

L'état voyage dans la page, signé : le visiteur peut le lire et renvoyer un état ancien, pas en inventer un. Une décision qui compte, comme un prix ou un stock, se vérifie dans vos données.

## Scènes 3D

Une scène se décrit en Feron, et le navigateur la dessine avec WebGL.

```python
depuis atlas importer boîte, cylindre, scène, sphère

scène(
    "Un arbre sur une pelouse",
    boîte(6, 0.3, 6, 0.1, couleur="#9cc777"),
    cylindre(0.15, 1.5, place=(0, 0.9, 0), couleur="#7a4f35"),
    sphère(0.9, place=(0, 2.2, 0), couleur="#3f8f5b"),
    distance=14,
)
```

| Forme | Mesures |
| --- | --- |
| `boîte(largeur, hauteur, profondeur, arrondi)` | `arrondi` adoucit les arêtes |
| `sphère(rayon)` | |
| `cylindre(rayon, hauteur, sommet=…)` | `sommet=0` donne un cône |
| `anneau(rayon, épaisseur)` | |
| `tournage(contour)` | un contour de points `(rayon, hauteur)` tourné comme un vase |
| `groupe(…)` | des formes qui bougent ensemble |

| Réglage d'une forme | Effet |
| --- | --- |
| `place=(x, y, z)`, `tourne=(x, y, z)`, `taille` | où elle est, ses angles en degrés, son échelle. `y` monte |
| `couleur`, `brillance`, `opacité` | sa matière, de 0 à 1 pour les deux dernières |
| `seconde`, `motif="bandes"` ou `"taches"` | une seconde couleur, mêlée à la première |
| `éclat`, `halo` | elle éclaire d'elle-même, avec une lueur autour |
| `tours`, `flotte` | tours par seconde sur elle-même, hauteur de son balancement |
| `clé` | un nom pour la suivre d'un rendu à l'autre |

La scène reçoit `angle`, `élévation`, `distance` et `cible` pour la caméra, `soleil`, `jour`, `force`, `ciel` et `ambiance` pour la lumière, `tourne` en degrés par seconde et `étoiles`. Son fond est transparent : celui de la page se voit derrière. Donnez-lui sa hauteur dans la feuille de style.

Dans un composant vivant, une scène redessinée ne saute pas : places, couleurs et lumières glissent vers leurs nouvelles valeurs, et le visiteur garde son point de vue. Il la fait tourner en la tirant.

La description est lue à qui ne voit pas la scène, et `secours=` s'affiche sans WebGL 2. Un bouton arrête le mouvement, qui ne démarre pas chez qui a demandé moins d'animations. Tout ce qu'une scène permet de choisir doit aussi avoir son bouton dans la page.

Les modèles tout faits (glTF) et les images posées sur une forme ne se chargent pas encore.

## Garder une page

`garder = 60`, en haut d'une page, la garde une minute ; `garder = vrai`, jusqu'à l'arrêt du moteur. Passé ce temps, le visiteur suivant reçoit encore l'ancienne pendant que la nouvelle se fait. `demande.oublier("/blog")` la fait refaire tout de suite.

Une page gardée est la même pour tous : si elle lit la session, un cookie ou un paramètre, Atlas s'arrête et le dit.

`feron atlas construire` écrit les pages gardées dans `sortie/`, à poser chez n'importe quel hébergeur. Une adresse variable donne ses valeurs avec `chemins()`.

## Valeurs communes

Chaque ouvrier a ses propres variables. `partagé` leur en donne de communes, jusqu'à l'arrêt du moteur :

```python
depuis atlas importer partagé

partagé.modifier("visites", fonction(n): n + 1, 0)
```

## Essayer

```python
depuis atlas importer Site
depuis attentes importer égal


fonction test_accueil():
    égal(Site().demander("GET", "/").code, 200)
```

`feron tester` lance ces essais sans ouvrir de port. `demander` accepte aussi `champs=`, `json=` et `entêtes=`.

## Réglages

`reglages.fe`, à la racine du site : `nom`, `description`, `langue`, `adresse`, `styles`, `entêtes` et `sûreté` (l'entête `content-security-policy`).

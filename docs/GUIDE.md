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

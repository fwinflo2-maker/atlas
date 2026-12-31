# Atlas

Le cadre web de [Feron](https://github.com/fwinflo2-maker/feron), le langage de programmation en français. Un dossier donne une adresse, une fonction donne une page, et le moteur la sert. Sans Node, sans dépendance, sans étape de construction.

```
feron atlas nouveau mon-site
cd mon-site
feron atlas développer
```

`pages/bonjour/[nom]/page.fe` répond à `/bonjour/Awa` :

```python
depuis atlas importer Page, titre1

garder = 60


fonction page(demande, nom):
    retourner Page(titre1(f"Bonjour {nom} !"), titre=nom)
```

Atlas est compris dans [Feron](https://github.com/fwinflo2-maker/feron/releases/latest), à partir de la 0.14.0 : il n'y a rien d'autre à installer. Le site de Feron [montre ses scènes 3D en vrai](https://sublime-lightseagreen-crow-93.hostingersite.com/atlas).

## Ce qu'il apporte

- **Des pages par fichiers** : adresses variables, cadres emboîtés, gardes, pages d'erreur.
- **Des composants vivants** : une page réagit au clic et à la frappe, et tout s'écrit en Feron.
- **Des scènes 3D** : une maquette, un produit ou un ciel, avec lumière et ombres, sans JavaScript à écrire.
- **Des pages gardées** : faites une fois, servies ensuite depuis la mémoire, refaites en arrière-plan.
- **Des formulaires et des sessions** : cookies signés, demandes venues d'un autre site refusées.
- **Une navigation sans rechargement** : les pages se préparent au survol, et tout marche encore sans JavaScript.
- **Un atelier** : la page suit vos fichiers, et une faute s'y affiche avec sa ligne.
- **Des essais sans réseau** : `Site().demander("GET", "/")`, lancés par `feron tester`.
- **Un moteur en Rust** : un interpréteur par cœur, connexions gardées ouvertes, temps et mémoire bornés.

## Lire la suite

- [Huit sites d'exemple](exemples/LISEZMOI.md), dont trois en 3D.
- [Guide](docs/GUIDE.md) : tout ce qu'une page peut faire.
- [Mettre en service](docs/SERVICE.md) : HTTPS, clé secrète, limites.
- [Le moteur](docs/MOTEUR.md) : comment il est fait, et comment Feron s'y branche.
- [Le marché](exemples/marche) : une application complète.

## Le dépôt

| Dossier | Contenu |
| --- | --- |
| `cadre` | le module `atlas`, en Feron, et le script du navigateur |
| `src` | le moteur, en Rust |
| `modele` | le site que crée `feron atlas nouveau` |
| `exemples` | des applications complètes |
| `tests` | un vrai site, servi par le vrai moteur |

Licence MIT.

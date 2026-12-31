# Mettre un site en service

```
feron atlas servir --hôte 0.0.0.0 --port 3000
```

1. Placez devant Atlas un serveur qui fournit HTTPS, comme Caddy ou nginx, et faites-lui envoyer `X-Forwarded-Proto` : les cookies deviennent alors `Secure`. Il peut aussi compresser les pages.
2. Donnez une clé longue et secrète dans la variable `ATLAS_SECRET`. Sans elle, Atlas en écrit une dans `.atlas/secret`. La changer ferme toutes les sessions.
3. Gardez vos données dans des fichiers ou une base : `partagé` et les pages gardées disparaissent à l'arrêt.

## Les bornes

| Quoi | Borne |
| --- | --- |
| Connexions à la fois | 512 |
| Demandes en attente | 1 024, puis réponse 503 |
| Corps d'une demande | 4 Mio |
| Temps pour envoyer une demande | 20 s |
| Temps pour faire une page | 60 s, et 300 millions d'étapes |
| Pages gardées | 10 000, ou 256 Mio |

## Ce qu'Atlas ne fait pas encore

- HTTPS, HTTP/2 et la compression : c'est le rôle du serveur placé devant.
- Les fichiers envoyés par un formulaire (`multipart/form-data`).
- Les réponses envoyées au fil de l'eau, et les WebSockets.
- Le redimensionnement des images.
- Les réponses binaires faites par un programme : seul `public` en sert.

Un site qui emploie des bibliothèques Python tourne avec un seul ouvrier.

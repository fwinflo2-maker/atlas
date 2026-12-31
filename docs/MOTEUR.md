# Le moteur

Le moteur joue le rôle de Node : il tient le réseau et fait tourner le programme. Il n'emploie que la bibliothèque standard de Rust.

```
connexion ── fichier de public ?  ── oui ─▶ envoyé depuis le disque
          └─ page gardée ?        ── oui ─▶ envoyée depuis la mémoire
          └─ file d'attente ─▶ un ouvrier ─▶ répondre(…), en Feron
```

Chaque ouvrier a son propre interpréteur, dans son propre fil : deux pages se calculent en même temps, sur deux cœurs. Un client lent occupe une connexion, jamais un ouvrier.

| Fichier | Rôle |
| --- | --- |
| `src/http.rs` | lire une demande sans se fier à ce qu'elle annonce |
| `src/moteur.rs` | connexions, fichiers, pages gardées, file d'attente |
| `src/sceau.rs` | signatures des cookies et des composants (HMAC-SHA-256) |
| `src/lib.rs` | commandes, ouvriers, fonctions du module |
| `cadre/atlas.fe` | adresses, HTML, formulaires, sessions, composants |
| `cadre/client.js` | navigation, formulaires et composants dans le navigateur |

## Le lien avec Feron

Atlas ne dépend pas de Feron : il demande un `Interprete`, et Feron le lui fournit dans [`src/atlas.rs`](https://github.com/fwinflo2-maker/feron/blob/main/feron/src/atlas.rs). Feron embarque une copie d'Atlas dans `feron/atlas`, prise ici par `outils/prendre_atlas.sh`, qui note la révision exacte : les corrections se font dans ce dépôt.

Pour essayer une modification d'Atlas dans Feron, les deux dépôts côte à côte :

```
cd feron/feron
bash outils/prendre_atlas.sh ../../atlas
cargo build
FERON=$PWD/target/debug/feron cargo test --manifest-path ../../atlas/Cargo.toml
```

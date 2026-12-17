# BENDJICAM

Site vitrine de l’agence BENDJICAM, consacré aux voyages au Bénin, à Djibouti et au Cameroun.

## Site en ligne (GitHub Pages)

Le site est publié automatiquement sur GitHub Pages à chaque modification du dossier `site/` sur la branche `main` (workflow `.github/workflows/pages.yml`) :

**https://agence-bendjicam.github.io/Agence-BENDJICAM/**

Activation unique si nécessaire : dans le dépôt GitHub, **Settings > Pages > Build and deployment > Source : GitHub Actions**. Tous les chemins du site sont relatifs, donc le même dossier `site/` fonctionne sur GitHub Pages (sous-chemin) et dans Docker (racine).

## Interface

Le style repose en priorité sur **Bootstrap 5.3** (CDN) et Bootstrap Icons : barre de navigation responsive, carrousel d'accueil, cartes, accordéon FAQ, boutons et validation du formulaire. `site/style/style.css` ne contient que les variables de marque BENDJICAM et les ajustements propres au site. Le JavaScript (`site/js/site.js`) ajoute les animations d'apparition au défilement, les compteurs animés, le filtre des destinations et le retour en haut de page, en respectant `prefers-reduced-motion`.

## Crédits photos

- Bénin, Monument Amazone à Cotonou (`site/img/benin-amazone.jpg`) : Alfrednadjere, « Monument de l'Amazone au Bénin », [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Monument_de_l%27Amazone_au_Benin.jpg) (image redimensionnée pour le web).
- Djibouti et Cameroun : voir les crédits détaillés sur la page Contact du site (`site/utility.html#credits`).

## Installation sur un serveur Linux neuf

Sur le serveur (Ubuntu, WSL ou Multipass, avec Docker installé), clonez le dépôt dans `~/serveur/projet-final` :

```sh
mkdir -p ~/serveur
git clone https://github.com/Agence-BENDJICAM/Agence-BENDJICAM.git ~/serveur/projet-final
cd ~/serveur/projet-final
ls -l scripts/
```

Les scripts sont exécutables dès le clone (`-rwxr-xr-x`) : vérifiez avec `ls -l scripts/` que `deploy.sh` et `stats.sh` sont bien en mode Git `100755`. Ajoutez ensuite un domaine local dans `/etc/hosts` :

```sh
echo "127.0.0.1 bendjicam.test" | sudo tee -a /etc/hosts
```

Premier déploiement, puis vérification :

```sh
./scripts/deploy.sh
curl http://bendjicam.test:8081
```

## Déploiement : `scripts/deploy.sh`

Mise à jour du site en une commande : le script se place dans le dépôt, récupère les dernières modifications (`git pull`), reconstruit l’image Docker (`docker build -t projet-final .`), remplace le conteneur `site` (`docker rm -f site` puis `docker run -d --name site -p 8081:80 projet-final`), vérifie avec `curl` que http://localhost:8081 répond, puis affiche « Déploiement réussi » ou un message d’échec avec `exit 1`.

## Statistiques : `scripts/stats.sh`

Fréquentation du site à partir du journal du conteneur (`docker logs site`) : nombre de requêtes, nombre d’erreurs 404, adresse IP la plus active et page la plus demandée, calculés avec des pipes `grep`/`cut`/`sort`/`uniq -c`/`sort -rn`/`head`. Le nom du conteneur peut être passé en argument (`./scripts/stats.sh autre-conteneur`, `site` par défaut). Si le conteneur n’existe pas ou n’a reçu aucune visite, le script affiche un message clair et s’arrête avec `exit 1`.

```sh
./scripts/stats.sh
```

Si `./scripts/stats.sh` renvoie « Permission denied », vérifiez son mode avec `ls -l scripts/stats.sh` : il doit être exécutable (`-rwxr-xr-x`, mode Git `100755`).  Le site est également construit par GitHub Actions lors des pull requests (workflow `.github/workflows/docker.yml`).

## Recherche et simulation de vols

La recherche de [`site/index.html`](site/index.html) permet de choisir une ville de départ, une destination, un mois et le nombre de voyageurs. La page Destinations affiche trois variantes de prix fictives par pays (neuf scénarios si les trois destinations sont sélectionnées), avec un total calculé pour le groupe. Les variantes sont des exemples tarifaires, pas des horaires ou des vols identifiés.

**Ces tarifs sont entièrement fictifs et servent uniquement à la démonstration.** Ils ne proviennent d’aucune compagnie aérienne et ne représentent ni vols disponibles ni prix réels. Aucun billet ne peut être réservé depuis le simulateur.

## Formulaire de contact

Le formulaire de [`site/utility.html`](site/utility.html) fonctionne en **envoi simulé** : après validation, la demande est enregistrée dans la session du navigateur et la page [`site/merci.html`](site/merci.html) affiche une **attestation d’envoi** (numéro de référence, date et heure, récapitulatif des informations saisies, impression possible). Aucun e-mail réel n’est transmis et aucun prestataire externe n’est utilisé ; une mention en bas de l’attestation le précise.

Les coordonnées publiques sont indiquées sur la page Contact pour un échange direct par téléphone ou e-mail. Le formulaire comprend une case de consentement ; n’y saisissez pas d’informations sensibles, l’envoi restant une démonstration.

## Informations à compléter avant toute vente

La page Contact contient une liste des mentions d’entreprise et de vente à renseigner selon le pays d’immatriculation de l’agence. Les exemples d’itinéraires affichés sur la page Destinations sont des inspirations non contractuelles. Aucune réservation ni aucun paiement ne sont proposés sur le site.

La page de réassurance n’affiche pas de faux avis : les témoignages clients ne pourront être ajoutés qu’après réception d’avis authentiques et de l’autorisation de leurs auteurs.

## Structure du dépôt

```text
projet-final/
├── Dockerfile
├── .dockerignore
├── README.md
├── scripts/
│   ├── deploy.sh
│   └── stats.sh
└── site/
    ├── index.html
    ├── about.html
    ├── blog.html
    ├── destination.html
    ├── reassurance.html
    ├── utility.html
    ├── merci.html
    ├── style/
    │   └── style.css
    ├── js/
    │   └── site.js
    └── img/
        └── logo et photos des destinations
```

Les pages HTML vivent directement dans `site/` (pas de sous-dossier `html/`), les scripts Shell de déploiement et de statistiques dans `scripts/` à la racine, et le JavaScript du site dans `site/js/`.

## Pages et fichiers principaux

- `Dockerfile` — image PHP avec Apache pour servir le site
- `.github/workflows/docker.yml` — construction de l’image Docker lors des pull requests
- `scripts/deploy.sh` — déploiement Docker en une commande (git pull, build, conteneur sur le port 8081, vérification curl)
- `scripts/stats.sh` — fréquentation du site depuis `docker logs` (requêtes, 404, IP la plus active, page la plus demandée)
- `site/index.html` — accueil et recherche de voyages
- `site/destination.html` — inspirations de destinations et exemples d’itinéraires non contractuels
- `site/about.html` — présentation de l’esprit BENDJICAM
- `site/reassurance.html` — engagements et FAQ
- `site/blog.html` — guides et inspirations
- `site/utility.html` — contact, formulaire et informations légales
- `site/merci.html` — attestation d’envoi du formulaire (envoi simulé)
- `site/style/style.css` — variables de marque et ajustements (Bootstrap 5.3 en priorité via CDN)
- `site/js/site.js` — filtrage des destinations, simulation fictive de vols, animations et validation du formulaire
- `.github/workflows/pages.yml` — publication automatique sur GitHub Pages
- `site/img/` — logo et photos des destinations

Les itinéraires, tarifs et disponibilités réels sont à confirmer auprès de l’agence et des transporteurs. Complétez les mentions légales et les conditions de vente avant la mise en ligne.

## Équipe — qui a fait quoi

- [@SAINLIOU-dot](https://github.com/SAINLIOU-dot) (Sainliou) : création du dépôt et de ses règles, structure du README, `Dockerfile` et `.dockerignore`, revues techniques, vérification finale, dépôt du lien sur Boostcamp.
- [@kemidagnon08-art](https://github.com/kemidagnon08-art) (Kimi) : génération du site dans `site/`, revue de la PR Dockerfile, mise à jour finale du README avec les captures.
- [@OnellChristina](https://github.com/OnellChristina) (Onell Christina) : écriture de `scripts/deploy.sh`, installation sur le serveur, premier déploiement, captures deploy et curl.
- Hassan : écriture de `scripts/stats.sh`, test des statistiques, captures stats.

Travail d'équipe : Sainliou, Onell Christina, Kimi et Hassan.

## Captures

### Déploiement réussi (deploy.sh)

![Déploiement réussi](docs/captures/deploy.png)

### Statistiques (stats.sh)

![Statistiques](docs/captures/stats.png)

### Vérification du domaine local (curl)

![Curl bendjicam.test:8081](docs/captures/curl.png)

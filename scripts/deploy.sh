#!/usr/bin/env bash
# Script de déploiement du site BENDJICAM (projet final Linux).
# Il met à jour le dépôt, reconstruit l'image Docker, remplace le
# conteneur « site » sur le port 8081 et vérifie que le site répond.

# Arrêter le script dès qu'une commande échoue.
set -e

# Se placer dans le dossier du dépôt (le parent du dossier scripts/).
cd "$(dirname "$0")/.."

# Récupérer les dernières modifications depuis GitHub.
git pull

# Reconstruire l'image Docker du site à partir du Dockerfile.
docker build -t projet-final .

# Supprimer l'ancien conteneur s'il existe (sans erreur s'il n'existe pas).
docker rm -f site 2>/dev/null || true

# Lancer le nouveau conteneur en arrière-plan, port 8081 vers le port 80.
docker run -d --name site -p 8081:80 projet-final

# Laisser quelques secondes à Apache pour démarrer dans le conteneur.
sleep 2

# Essayer de joindre le site jusqu'à 5 fois avant d'abandonner.
for tentative in 1 2 3 4 5; do
  # Tester si le site répond sur le port 8081 (sans afficher la page).
  if curl -s -o /dev/null http://localhost:8081; then
    # Le site répond : annoncer la réussite du déploiement.
    echo "Déploiement réussi : http://localhost:8081"
    # Terminer le script avec un code de succès.
    exit 0
  fi
  # Attendre une seconde avant la prochaine tentative.
  sleep 1
done

# Le site ne répond toujours pas : afficher un message d'échec clair.
echo "Échec du déploiement : le site ne répond pas sur http://localhost:8081" >&2

# Terminer le script avec un code d'erreur.
exit 1

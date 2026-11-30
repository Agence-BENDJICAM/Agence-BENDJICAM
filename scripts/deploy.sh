#!/usr/bin/env bash

# Indique que le script doit être exécuté avec Bash.
# Arrête le script dès qu'une commande échoue.
set -e

# Définit le chemin du projet sur le serveur.
DEPLOY_DIR="$HOME/serveur/Agence-BENDJICAM"

# Vérifie que le dossier du projet existe.
if [ ! -d "$DEPLOY_DIR" ]; then
    echo "Erreur : le dossier du projet n'existe pas."
    exit 1
fi

# Se place dans le dossier du projet.
cd "$DEPLOY_DIR"

# Récupère les dernières modifications depuis GitHub.
git pull

# Copie le fichier HTML dans le dossier du serveur web.
sudo cp site/index.html /var/www/html/

# Copie le fichier CSS dans le dossier du serveur web.
sudo cp site/style.css /var/www/html/

# Affiche un message de confirmation.
echo "Déploiement terminé avec succès !"
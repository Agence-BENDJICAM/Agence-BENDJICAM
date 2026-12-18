#!/usr/bin/env bash
# Script de statistiques du site BENDJICAM (projet final Linux).
# Il lit le journal du conteneur Docker et affiche 4 indicateurs :
# requêtes, erreurs 404, IP la plus active, page la plus demandée.
# Usage : ./scripts/stats.sh [nom-du-conteneur]  (défaut : site)
# Mode Git attendu : 100755 (exécutable), comme scripts/deploy.sh.

# Nom du conteneur à analyser : premier argument, ou « site » par défaut.
conteneur="${1:-site}"

# Vérifier que le conteneur existe, sinon arrêter avec un message clair.
if ! docker inspect "$conteneur" >/dev/null 2>&1; then
  # Expliquer le problème à l'utilisateur.
  echo "Erreur : le conteneur « $conteneur » n'existe pas. Lancez d'abord ./scripts/deploy.sh" >&2
  # Terminer le script avec un code d'erreur.
  exit 1
fi

# Lire le journal du conteneur (2>/dev/null écarte les messages de démarrage d'Apache).
journal=$(docker logs "$conteneur" 2>/dev/null)

# Ne garder que les lignes de requêtes HTTP du journal d'Apache.
requetes=$(echo "$journal" | grep '"GET\|"POST\|"HEAD' || true)

# Compter le nombre total de requêtes reçues.
nb_requetes=$(echo "$requetes" | grep -c . || true)

# Si aucune visite n'a été reçue, arrêter avec un message clair.
if [ "$nb_requetes" -eq 0 ]; then
  # Expliquer qu'il n'y a encore aucune visite à analyser.
  echo "Aucune visite reçue pour le moment : visitez le site puis relancez ./scripts/stats.sh" >&2
  # Terminer le script avec un code d'erreur.
  exit 1
fi

# Compter les erreurs 404 (code de réponse = champ 9 de chaque ligne).
nb_404=$(echo "$requetes" | cut -d' ' -f9 | grep -c '^404$' || true)

# Trouver l'IP la plus active (champ 1), triée par nombre de visites.
ip_active=$(echo "$requetes" | cut -d' ' -f1 | sort | uniq -c | sort -rn | head -n 1 | awk '{print $2}')

# Trouver la page la plus demandée (champ 7), triée par nombre de visites.
page_demandee=$(echo "$requetes" | cut -d' ' -f7 | sort | uniq -c | sort -rn | head -n 1 | awk '{print $2}')

# Afficher le nombre total de requêtes.
echo "Requêtes : $nb_requetes"

# Afficher le nombre d'erreurs 404.
echo "Erreurs 404 : $nb_404"

# Afficher l'adresse IP la plus active.
echo "IP la plus active : $ip_active"

# Afficher la page la plus demandée.
echo "Page la plus demandée : $page_demandee"

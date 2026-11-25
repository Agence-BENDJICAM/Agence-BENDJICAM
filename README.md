# BENDJICAM

Site vitrine de l’agence BENDJICAM, consacré aux voyages au Bénin, à Djibouti et au Cameroun.

## Prévisualisation locale

Depuis la racine du projet, ouvrez PowerShell et lancez :

```powershell
.\run-site.ps1
```

Ouvrez ensuite [http://127.0.0.1:8080/](http://127.0.0.1:8080/) dans votre navigateur. Laissez PowerShell ouvert pendant la visite ; `Ctrl+C` arrête le serveur.

N’ouvrez pas directement les pages HTML depuis l’explorateur Windows (`file://`) : le formulaire FormSubmit ne fonctionne pas de cette façon.

## Recherche et simulation de vols

La recherche de [`html/index.html`](html/index.html) permet de choisir une ville de départ, une destination, un mois et le nombre de voyageurs. La page Destinations affiche trois variantes de prix fictives par pays (neuf scénarios si les trois destinations sont sélectionnées), avec un total calculé pour le groupe. Les variantes sont des exemples tarifaires, pas des horaires ou des vols identifiés.

**Ces tarifs sont entièrement fictifs et servent uniquement à la démonstration.** Ils ne proviennent d’aucune compagnie aérienne et ne représentent ni vols disponibles ni prix réels. Aucun billet ne peut être réservé depuis le simulateur.

## Formulaire de contact

Le formulaire de [`html/Utility.html`](html/Utility.html) transmet ses champs à **sainliou4@gmail.com** avec [FormSubmit](https://formsubmit.co/). Lors du premier envoi, FormSubmit demande la confirmation de l’adresse de réception. Les demandes ne seront reçues qu’après cette confirmation.

Les coordonnées publiques sont indiquées sur la page Contact. Le formulaire comprend une case de consentement et transmet les données à un prestataire externe ; consultez la politique de confidentialité de FormSubmit avant de l’utiliser.

## Pages et fichiers

- `html/index.html` — accueil et recherche de voyages
- `html/Destination.html` — inspirations d’itinéraires
- `html/about.html` — présentation de l’esprit BENDJICAM
- `html/Reassurance.html` — engagements et FAQ
- `html/Blog.html` — guides et inspirations
- `html/Utility.html` — contact, formulaire et informations légales
- `style/style.css` — styles et mise en page responsive
- `script/site.js` — filtrage des inspirations et simulation fictive de vols
- `img/` — logo et photos des destinations
- `run-site.ps1` — serveur HTTP local de prévisualisation

Les itinéraires, tarifs et disponibilités réels sont à confirmer auprès de l’agence et des transporteurs. Complétez les mentions légales et les conditions de vente avant la mise en ligne.

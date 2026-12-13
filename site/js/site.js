const searchParams = new URLSearchParams(window.location.search);
const requestedDestination = searchParams.get("destination");
const requestedDate = searchParams.get("date");
const requestedTravelers = searchParams.get("voyageurs");
const requestedDeparture = searchParams.get("depart");
const requestedBudget = searchParams.get("budget");
const flightVariants = [
  {label: "Variante A", surcharge: 0},
  {label: "Variante B", surcharge: 120},
  {label: "Variante C", surcharge: 240},
];

const destinations = {
  benin: {
    label: "Bénin",
    airport: "Cotonou (COO)",
    samplePrices: {paris: 690, lyon: 790, bruxelles: 710},
  },
  djibouti: {
    label: "Djibouti",
    airport: "Djibouti (JIB)",
    samplePrices: {paris: 760, lyon: 850, bruxelles: 800},
  },
  cameroun: {
    label: "Cameroun",
    airport: "Douala (DLA)",
    samplePrices: {paris: 740, lyon: 820, bruxelles: 780},
  },
};

const departureCities = {
  paris: {label: "Paris", airport: "CDG"},
  lyon: {label: "Lyon", airport: "LYS"},
  bruxelles: {label: "Bruxelles", airport: "BRU"},
};

function formatPrice(amount) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatMonth(value) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value || "")) {
    return "";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}-01T00:00:00Z`));
}

function getTravelerCount(value) {
  if (value === "5+") {
    return 5;
  }

  const count = Number(value);
  return Number.isInteger(count) && count >= 1 && count <= 4 ? count : 2;
}

function createFlightOption(
  destinationKey,
  departureKey,
  variant,
  travelerCount,
  monthLabel,
) {
  const destination = destinations[destinationKey];
  const departure = departureCities[departureKey];
  const pricePerTraveler =
    destination.samplePrices[departureKey] + variant.surcharge;
  const option = document.createElement("article");
  option.className = "flight-option";

  const title = document.createElement("h4");
  title.textContent = `${variant.label} — vol A/R simulé vers ${destination.label}`;

  const route = document.createElement("p");
  route.className = "flight-route";
  route.textContent = `${departure.label} (${departure.airport}) → ${destination.airport}`;

  const date = document.createElement("p");
  date.className = "flight-date";
  date.textContent = monthLabel ? `Période souhaitée : ${monthLabel}` : "Période à définir";

  const travelers = document.createElement("p");
  travelers.className = "flight-travelers";
  travelers.textContent =
    requestedTravelers === "5+"
      ? "5 voyageurs ou plus (total calculé sur 5)"
      : `${travelerCount} voyageur${travelerCount === 1 ? "" : "s"}`;

  const prices = document.createElement("div");
  prices.className = "flight-prices";

  const perTraveler = document.createElement("span");
  perTraveler.textContent = `${formatPrice(pricePerTraveler)} / personne`;

  const total = document.createElement("strong");
  total.textContent = `Total simulé : ${formatPrice(pricePerTraveler * travelerCount)}`;

  prices.append(perTraveler, total);

  const contactLink = document.createElement("a");
  contactLink.className = "text-link";
  contactLink.textContent = "Demander un devis réel →";
  const contactParams = new URLSearchParams({
    destination: destinationKey,
    depart: departureKey,
    voyageurs: requestedTravelers || String(travelerCount),
    budget: `Simulation fictive ${variant.label} : ${formatPrice(pricePerTraveler)} / personne`,
  });
  if (requestedDate) {
    contactParams.set("date", requestedDate);
  }
  contactLink.href = `utility.html?${contactParams.toString()}#contact-form`;

  option.append(title, route, date, travelers, prices, contactLink);
  return option;
}

const resultMessage = document.querySelector("#search-result");
const flightResults = document.querySelector("#flight-results");
const flightOptions = document.querySelector("#flight-options");

if (resultMessage) {
  const cards = document.querySelectorAll(".trip-card[data-destination]");
  const sampleRoutes = document.querySelectorAll(".sample-route[data-destination]");
  const monthLabel = formatMonth(requestedDate);
  const departure = departureCities[requestedDeparture]
    ? requestedDeparture
    : "paris";
  const travelerCount = getTravelerCount(requestedTravelers);
  const selectedDestinations =
    requestedDestination && requestedDestination !== "tous"
      ? [requestedDestination]
      : Object.keys(destinations);
  const hasSearch = Boolean(
    requestedDestination || requestedDate || requestedTravelers,
  );

  if (requestedDestination && requestedDestination !== "tous") {
    const matchingCard = document.querySelector(
      `[data-destination="${requestedDestination}"]`,
    );

    if (matchingCard) {
      cards.forEach((card) => {
        card.hidden = card !== matchingCard;
      });
      sampleRoutes.forEach((route) => {
        route.hidden = route.dataset.destination !== requestedDestination;
      });
    } else {
      resultMessage.textContent =
        "Cette destination n'est pas disponible dans les inspirations affichées.";
    }
  }

  if (hasSearch && selectedDestinations.every((key) => destinations[key])) {
    const departureDetails = departureCities[departure];
    const searchSummary = [
      departureDetails.label,
      selectedDestinations
        .map((key) => destinations[key].label)
        .join(", "),
      monthLabel,
      requestedTravelers === "5+"
        ? "5 voyageurs ou plus"
        : `${travelerCount} voyageur${travelerCount === 1 ? "" : "s"}`,
    ]
      .filter(Boolean)
      .join(" · ");

    resultMessage.textContent = `Simulation fictive : ${searchSummary}.`;
    flightOptions.replaceChildren(
      ...selectedDestinations.flatMap((destinationKey) =>
        flightVariants.map((variant) =>
          createFlightOption(
            destinationKey,
            departure,
            variant,
            travelerCount,
            monthLabel,
          ),
        ),
      ),
    );
    flightResults.hidden = false;
  }
}

const destinationSelect = document.querySelector("#destination");
if (destinationSelect && requestedDestination) {
  const destinationLabels = {
    benin: "Bénin",
    djibouti: "Djibouti",
    cameroun: "Cameroun",
  };
  destinationSelect.value = destinationLabels[requestedDestination] || "";
}

const departureSelect = document.querySelector("#depart");
if (departureSelect && departureCities[requestedDeparture]) {
  departureSelect.value = requestedDeparture;
}

const dateInput = document.querySelector("#dates");
if (dateInput && formatMonth(requestedDate)) {
  dateInput.value = requestedDate;
}

const travelerSelect = document.querySelector("#voyageurs");
if (
  travelerSelect &&
  [...travelerSelect.options].some(
    (option) => option.value === requestedTravelers,
  )
) {
  travelerSelect.value = requestedTravelers;
}

const budgetInput = document.querySelector("#budget");
if (
  budgetInput &&
  requestedBudget &&
  requestedBudget.startsWith("Simulation fictive ")
) {
  budgetInput.value = requestedBudget;
}

/* ---------- Dynamisme : animations, compteurs, filtres, validation ---------- */
const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Carrousel hero : pas d'autoplay si mouvement réduit, boutons synchronisés.
const heroCarousel = document.querySelector("#heroCarousel");
if (heroCarousel) {
  if (mouvementReduit && window.bootstrap) {
    window.bootstrap.Carousel.getOrCreateInstance(heroCarousel, { ride: false }).pause();
  }
  heroCarousel.addEventListener("slid.bs.carousel", (event) => {
    document.querySelectorAll(".hero-carousel-controls .btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === event.to);
    });
  });
}

// Apparition au défilement.
const elementsReveal = document.querySelectorAll(
  ".destination-card, .experience-card, .journal-card, .trip-card, .sample-route, .values-grid article, .commitments-grid article, .article-copy, .stats-band",
);
if ("IntersectionObserver" in window && !mouvementReduit) {
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((entree) => {
        if (entree.isIntersecting) {
          entree.target.classList.add("reveal-visible");
          observateur.unobserve(entree.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  elementsReveal.forEach((el) => {
    el.classList.add("reveal");
    observateur.observe(el);
  });
}

// Compteurs animés.
document.querySelectorAll("[data-compteur]").forEach((el) => {
  const cible = Number(el.dataset.compteur);
  if (mouvementReduit || !("IntersectionObserver" in window)) {
    el.textContent = cible;
    return;
  }
  const observateur = new IntersectionObserver(
    (entrees) => {
      if (!entrees[0].isIntersecting) return;
      observateur.disconnect();
      const debut = performance.now();
      const duree = 1200;
      const pas = (maintenant) => {
        const progression = Math.min((maintenant - debut) / duree, 1);
        el.textContent = Math.round(cible * progression);
        if (progression < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    },
    { threshold: 0.4 },
  );
  observateur.observe(el);
});

// Filtre des destinations (boutons Bootstrap).
const boutonsFiltre = document.querySelectorAll(".filtre-destination");
if (boutonsFiltre.length) {
  boutonsFiltre.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const filtre = bouton.dataset.filtre;
      boutonsFiltre.forEach((b) => {
        const actif = b === bouton;
        b.classList.toggle("active", actif);
        b.classList.toggle("btn-dark", actif);
        b.classList.toggle("btn-outline-dark", !actif);
        b.setAttribute("aria-pressed", String(actif));
      });
      document
        .querySelectorAll(".trip-card[data-destination], .sample-route[data-destination]")
        .forEach((carte) => {
          carte.hidden = filtre !== "tous" && carte.dataset.destination !== filtre;
        });
      const message = document.querySelector("#search-result");
      if (message) {
        message.textContent =
          filtre === "tous"
            ? "Toutes les destinations sont affichées."
            : `Inspirations affichées : ${bouton.textContent.trim()}.`;
      }
    });
  });
}

// Validation Bootstrap du formulaire de contact.
document.querySelectorAll("form.needs-validation").forEach((formulaire) => {
  formulaire.addEventListener("submit", (event) => {
    if (!formulaire.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }
    formulaire.classList.add("was-validated");
  });
});

// Retour en haut de page.
const retourHaut = document.querySelector("#retour-haut");
if (retourHaut) {
  window.addEventListener(
    "scroll",
    () => retourHaut.classList.toggle("visible", window.scrollY > 500),
    { passive: true },
  );
  retourHaut.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: mouvementReduit ? "auto" : "smooth" }),
  );
}

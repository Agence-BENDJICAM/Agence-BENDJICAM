const searchParams = new URLSearchParams(window.location.search);
const requestedDestination = searchParams.get("destination");
const requestedDate = searchParams.get("date");
const requestedTravelers = searchParams.get("voyageurs");
const resultMessage = document.querySelector("#search-result");

if (resultMessage) {
  const cards = document.querySelectorAll("[data-destination]");
  const destinationLabels = {
    benin: "Bénin",
    djibouti: "Djibouti",
    cameroun: "Cameroun",
  };
  const monthLabel = /^\d{4}-(0[1-9]|1[0-2])$/.test(requestedDate || "")
    ? new Intl.DateTimeFormat("fr-FR", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(`${requestedDate}-01T00:00:00Z`))
    : "";
  const travelerLabel = requestedTravelers
    ? `${requestedTravelers} voyageur${requestedTravelers === "1" ? "" : "s"}`
    : "";
  const searchDetails = [
    destinationLabels[requestedDestination] || "",
    monthLabel,
    travelerLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  if (requestedDestination && requestedDestination !== "tous") {
    const matchingCard = document.querySelector(
      `[data-destination="${requestedDestination}"]`,
    );

    if (matchingCard) {
      cards.forEach((card) => {
        card.hidden = card !== matchingCard;
      });
      resultMessage.textContent = `Votre recherche : ${searchDetails}. Dates, disponibilités et tarif à confirmer avec l'agence.`;
    } else {
      resultMessage.textContent = "Cette destination n'est pas disponible dans les inspirations affichées.";
    }
  } else if (requestedDate || requestedTravelers) {
    resultMessage.textContent = `Votre recherche : ${searchDetails || "toutes les destinations"}. Dates, disponibilités et tarif à confirmer avec l'agence.`;
  }
}

const destinationSelect = document.querySelector("#destination");
if (destinationSelect && requestedDestination) {
  const destinationLabels = {benin: "Bénin", djibouti: "Djibouti", cameroun: "Cameroun"};
  destinationSelect.value = destinationLabels[requestedDestination] || "";
}

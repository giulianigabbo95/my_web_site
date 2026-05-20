const skills = [
  "C / C++ / C#",
  "Python & Java",
  "HTML, CSS & JS",
  "SQL",
  "LaTeX",
  "Git & GitHub",
  "Power BI & Fabric",
  "Docker",
  "Kali & Parrot"
];

const button = document.querySelector("#btn-skills");
const container = document.querySelector("#skills-container");

if (button && container) {
  button.addEventListener("click", () => {
    container.innerHTML = "";

    skills.forEach((skill, index) => {
      const tag = document.createElement("span");

      tag.className = "skill-tag";
      tag.textContent = skill;
      tag.style.animationDelay = `${index * 0.1}s`;

      container.appendChild(tag);
    });

    button.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    button.style.opacity = "0";
    button.style.pointerEvents = "none";
    button.style.transform = "translateY(-8px)";
  });
}

const projects = {
  "image-recognizer": {
    title: "Image Recognizer Bot",
    description:
      "Progetto di classificazione immagini basato su CNN su dataset CIFAR-10. Sviluppo e addestramento del modello, integrazione di una web demo tramite Streamlit e bot Discord per il test delle predizioni."
  },

  "workshop-denuncia": {
    title: "Workshop Denuncia @via Web",
    description:
      "Workshop organizzato da PagoPA in collaborazione con SMC per lo sviluppo della funzionalità di denuncia di smarrimento tramite app IO, finalizzato alla digitalizzazione delle procedure burocratiche presso le FF.OO."
  },

  tsea: {
    title: "Tessera Sanitaria Elettronica Avanzata - TSEA",
    description:
      "Prototipo hardware/software per il tracciamento delle prestazioni sanitarie, con lo scopo di ottimizzare i processi del SSN e ridurre i rischi di complicazioni."
  },

  arkadia: {
    title: "Arkadia Pub 4.0",
    description:
      "Progetto universitario orientato al miglioramento di un esercizio commerciale tramite soluzioni informatiche per clientela, ricavi, esperienza utente e riduzione dei costi."
  },

  monichol: {
    title: "Monichol",
    description:
      "Applicazione classificata sul podio di un Hackathon a tema Telemedicina, finalizzata al monitoraggio del consumo giornaliero di colesterolo da parte dell'utente."
  },

  avgs: {
    title: "Automatic Vacation Generator System - AVGS",
    description:
      "Prototipo di applicazione basata su Intelligenza Artificiale, finalizzata ad assistere gli utenti nella scelta di nuove mete turistiche in base alle esperienze precedenti."
  },

  "database-mercatino": {
    title: "Database Mercatino dell'Usato",
    description:
      "Prototipo di database sviluppato per risolvere un problema di gestione della merce in una catena di negozi."
  }
};

const projectCards = document.querySelectorAll(".project-card");
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalClose = document.querySelector("#modal-close");

function openModal(projectId) {
  const project = projects[projectId];

  if (!project || !modal || !modalTitle || !modalDescription) return;

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.project);
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && modal.classList.contains("active")) {
    closeModal();
  }
});
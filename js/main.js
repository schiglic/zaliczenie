// Płynne przewijanie do sekcji nawigacji
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    event.preventDefault();
    const yOffset = -72;
    const y =
      targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  });
});

// Bieżący rok w stopce
const yearSpan = document.getElementById("currentYear");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Interaktywna galeria z lighboxem
(function initGalleryLightbox() {
  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item img")
  );
  const modal = document.getElementById("galleryModal");
  const modalImage = document.getElementById("galleryModalImage");
  const modalCaption = document.getElementById("galleryModalCaption");
  let currentIndex = 0;

  if (!modal || !modalImage || !modalCaption || galleryItems.length === 0) {
    return;
  }

  function openModal(index) {
    currentIndex = index;
    const img = galleryItems[currentIndex];
    modalImage.src = img.getAttribute("src");
    modalImage.alt = img.getAttribute("alt") || "";
    modalCaption.textContent = img.getAttribute("alt") || "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext(step) {
    if (!galleryItems.length) return;
    currentIndex = (currentIndex + step + galleryItems.length) % galleryItems.length;
    const img = galleryItems[currentIndex];
    modalImage.src = img.getAttribute("src");
    modalImage.alt = img.getAttribute("alt") || "";
    modalCaption.textContent = img.getAttribute("alt") || "";
  }

  document.querySelectorAll(".gallery-item").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.getAttribute("data-gallery-index") || "0");
      openModal(index);
    });
  });

  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.getAttribute("data-gallery-action");
    if (action === "close") {
      closeModal();
    } else if (action === "prev") {
      showNext(-1);
    } else if (action === "next") {
      showNext(1);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeModal();
    } else if (event.key === "ArrowRight") {
      showNext(1);
    } else if (event.key === "ArrowLeft") {
      showNext(-1);
    }
  });
})();

// Walidacja formularzy (Bootstrap + własne komunikaty)
function setupFormValidation(formId, statusId) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);

  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      status.textContent = "Sprawdź proszę pola zaznaczone jako wymagane.";
      status.classList.remove("form-status--success");
      status.classList.add("form-status--error");
      return;
    }

    // Symulujemy poprawne wysłanie (bez serwera)
    form.classList.remove("was-validated");
    form.reset();
    status.textContent = "Formularz został poprawnie wypełniony (tryb demo, bez rzeczywistego wysyłania).";
    status.classList.remove("form-status--error");
    status.classList.add("form-status--success");
  });
}

setupFormValidation("tastingForm", "tastingStatus");
setupFormValidation("contactForm", "contactStatus");


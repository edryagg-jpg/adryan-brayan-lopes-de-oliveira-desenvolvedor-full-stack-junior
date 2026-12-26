const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");
const printButton = document.querySelector("#print-button");
const ratingOptions = document.querySelector("#rating-options");
const ratingFeedback = document.querySelector("#rating-feedback");

if (menuButton instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    }
  });
}

if (printButton instanceof HTMLButtonElement) {
  printButton.addEventListener("click", () => window.print());
}

if (ratingOptions instanceof HTMLFieldSetElement && ratingFeedback instanceof HTMLElement) {
  ratingOptions.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLInputElement) || event.target.name !== "rating") {
      return;
    }

    const rating = Number(event.target.value);
    ratingOptions.querySelectorAll(".rating-option").forEach((option, index) => {
      option.classList.toggle(
        "is-active",
        rating === 0 ? index === 0 : index > 0 && index <= rating
      );
    });

    ratingFeedback.textContent =
      rating === 0
        ? "Obrigado pela avaliação!"
        : `Obrigado! Você deu ${rating} de 5 estrelas.`;
  });
}
const carousel = document.querySelector("[data-gallery-carousel]");
const slides = [...carousel.querySelectorAll("[data-gallery-slide]")];
const indicators = [...document.querySelectorAll("[data-gallery-index]")];
const slidePositions = [
    "is-current",
    "is-next",
    "is-previous",
    "is-far-next",
    "is-far-previous",
    "is-hidden"
];
let currentIndex = 0;

function renderGallery() {
    slides.forEach((slide, index) => {
        const distance = (index - currentIndex + slides.length) % slides.length;
        const position = distance === 0
            ? "is-current"
            : distance === 1
                ? "is-next"
                : distance === slides.length - 1
                    ? "is-previous"
                    : distance === 2
                        ? "is-far-next"
                        : distance === slides.length - 2
                            ? "is-far-previous"
                            : "is-hidden";

        slide.classList.remove(...slidePositions);
        slide.classList.add(position);
        slide.setAttribute("aria-hidden", String(index !== currentIndex));

        const indicator = indicators[index];
        indicator.classList.toggle("is-active", index === currentIndex);
        if (index === currentIndex) {
            indicator.setAttribute("aria-current", "true");
        } else {
            indicator.removeAttribute("aria-current");
        }
    });
}

carousel.querySelectorAll("[data-gallery-step]").forEach((button) => {
    button.addEventListener("click", () => {
        const step = Number(button.dataset.galleryStep);
        currentIndex = (currentIndex + step + slides.length) % slides.length;
        renderGallery();
    });
});

indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
        currentIndex = Number(indicator.dataset.galleryIndex);
        renderGallery();
    });
});

renderGallery();

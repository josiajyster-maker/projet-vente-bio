const revealTargets = [
    ".hero-copy",
    ".history-layout",
    ".history-card",
    ".price-section .container > *",
    ".gallery-section .container > *",
    ".contact-grid > *",
    ".menu-hero .container",
    ".menu-card",
    ".special-order > *",
    ".gallery-page-hero .container",
    ".gallery-column",
    ".contact-page-hero .container",
    ".contact-layout > *"
].join(", ");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px"
    });

    document.querySelectorAll(revealTargets).forEach((element, index) => {
        element.classList.add("js-reveal");
        element.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
        revealObserver.observe(element);
    });

    document.body.classList.add("reveal-ready");
}

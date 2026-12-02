const fruits = [
    { name: "Mangue", icon: "🥭", price: 5_000, photo: "../img/fruits/mangue.jpg" },
    { name: "Banane", icon: "🍌", price: 3_500, photo: "../img/fruits/banane.jpg" },
    { name: "Litchi", icon: "🍒", price: 8_000, photo: "../img/fruits/litchi.jpg" },
    { name: "Ananas", icon: "🍍", price: 5_000, photo: "../img/fruits/ananas.jpg" },
    { name: "Papaye", icon: "🍈", price: 4_000, photo: "../img/fruits/papaye.jpg" },
    { name: "Orange", icon: "🍊", price: 5_000, photo: "../img/fruits/orange.jpg" },
    { name: "Avocat", icon: "🥑", price: 6_000, photo: "../img/fruits/avocat.jpg" },
    { name: "Pastèque", icon: "🍉", price: 4_000, photo: "../img/fruits/pasteque.jpg" },
    { name: "Fraise", icon: "🍓", price: 12_000, photo: "../img/fruits/fraise.jpg" },
    { name: "Citron", icon: "🍋", price: 5_000, photo: "../img/fruits/citron.jpg" },
    { name: "Noix de coco", icon: "🥥", price: 2_500, photo: "../img/fruits/noix-de-coco.jpg" },
    { name: "Raisin", icon: "🍇", price: 10_000, photo: "../img/fruits/raisin.jpg" }
];

const vegetables = [
    { name: "Carotte", icon: "🥕", price: 4_000, photo: "../img/legumes/carotte.jpg" },
    { name: "Brocoli", icon: "🥦", price: 6_000, photo: "../img/legumes/brocoli.jpg" },
    { name: "Oignon", icon: "🧅", price: 4_500, photo: "../img/legumes/oignon.jpg" },
    { name: "Pomme de terre", icon: "🥔", price: 5_000, photo: "../img/legumes/pomme-de-terre.jpg" },
    { name: "Tomate", icon: "🍅", price: 4_500, photo: "../img/legumes/tomate.jpg" },
    { name: "Courgette", icon: "🥒", price: 4_000, photo: "../img/legumes/courgette.jpg" },
    { name: "Aubergine", icon: "🍆", price: 5_000, photo: "../img/legumes/aubergine.jpg" },
    { name: "Chou", icon: "🥬", price: 3_500, photo: "../img/legumes/chou.jpg" },
    { name: "Haricot vert", icon: "🫛", price: 7_000, photo: "../img/legumes/haricot-vert.jpg" },
    { name: "Poivron", icon: "🫑", price: 6_000, photo: "../img/legumes/poivron.jpg" },
    { name: "Laitue", icon: "🥬", price: 3_500, photo: "../img/legumes/laitue.jpg" },
    { name: "Concombre", icon: "🥒", price: 4_000, photo: "../img/legumes/concombre.jpg" }
];

function initializeCarousel(category, items) {
    const carousel = document.querySelector(`[data-produce-carousel="${category}"]`);
    const card = carousel.closest(".produce-card");
    const previousPreview = carousel.querySelector('[data-preview="previous"]');
    const nextPreview = carousel.querySelector('[data-preview="next"]');
    const currentIcon = carousel.querySelector("[data-current-icon]");
    const currentName = card.querySelector("[data-current-name]");
    const currentPrice = card.querySelector("[data-current-price]");
    const position = card.querySelector("[data-carousel-position]");
    let currentIndex = 0;

    function render() {
        const current = items[currentIndex];
        const previous = items[(currentIndex - 1 + items.length) % items.length];
        const next = items[(currentIndex + 1) % items.length];

        currentIcon.textContent = current.icon;
        currentName.textContent = current.name;
        currentPrice.textContent = `${current.price.toLocaleString("fr-FR")} Ar`;
        card.style.backgroundImage =
            `linear-gradient(rgb(255 253 248 / 48%), rgb(255 253 248 / 62%)), url("${current.photo}")`;
        previousPreview.textContent = previous.icon;
        nextPreview.textContent = next.icon;
        position.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    carousel.querySelectorAll("[data-carousel-step]").forEach((button) => {
        button.addEventListener("click", () => {
            const step = Number(button.dataset.carouselStep);
            currentIndex = (currentIndex + step + items.length) % items.length;
            render();
        });
    });

    render();
}

initializeCarousel("fruits", fruits);
initializeCarousel("vegetables", vegetables);

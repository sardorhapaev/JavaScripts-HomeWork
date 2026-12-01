console.log("JavaScript подключён!");

const cards = document.querySelectorAll(".product-card");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesOnly = document.querySelector("#favorites-only");
const favoritesEmpty = document.querySelector("#favorites-empty");

function updateCatalog() {
    const favoriteCards = document.querySelectorAll(".product-card.is-favorite");
    const count = favoriteCards.length;
    favoritesCount.textContent = count;

    const onlyFavorites = favoritesOnly.checked;

    cards.forEach((card) => {
        const isFavorite = card.classList.contains("is-favorite");
        card.hidden = onlyFavorites && !isFavorite;
    });

    const isEmptyMessageVisible = onlyFavorites && count === 0;
    favoritesEmpty.hidden = !isEmptyMessageVisible;
}

cards.forEach((card) => {
    const favButton = card.querySelector(".favorite-button");
    favButton.addEventListener("click", () => {
        const isFavorite = card.classList.toggle("is-favorite");
        favButton.textContent = isFavorite ? "♥" : "♡";
        favButton.setAttribute("aria-pressed", String(isFavorite));
        updateCatalog();
    });

    const messageEl = card.querySelector(".message");
    const infoEl = card.querySelector(".info");
    const deliveryEl = card.querySelector(".delivery-info");

    card.querySelector(".btn-buy").addEventListener("click", () => {
        messageEl.textContent = "Товар добавлен в корзину!";
    });

    card.querySelector(".btn-details").addEventListener("click", () => {
        infoEl.textContent = "Гарантия: 12 месяцев.";
    });

    card.querySelector(".btn-delivery").addEventListener("click", () => {
        deliveryEl.textContent = "Доставка по городу — 300 ₽";
    });

    card.querySelector(".btn-clear").addEventListener("click", () => {
        messageEl.textContent = "";
        infoEl.textContent = "";
        deliveryEl.textContent = "";
    });
});

favoritesOnly.addEventListener("change", updateCatalog);

updateCatalog();

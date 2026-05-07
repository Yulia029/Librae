const authors = [
    { name: "A. Conan Doyle", country: "British Author", img: "img/doyle.jpeg" },
    { name: "Dazai Osamu", country: "Japanese Author", img: "img/dazai.jpg" },
    { name: "Edogawa Ranpo", country: "Japanese Author", img: "img/ranpo.jpg" },
    { name: "Nakajima Atsushi", country: "Japanese Author", img: "img/atsushi.jpg" },
];

function createAuthorCard(a) {
    return `
        <div class="author">
            <img src="${a.img}">
            <h6>${a.name}</h6>
            <small>${a.country}</small>
        </div>
    `;
}

function renderAuthors() {
    const container = document.getElementById("authorList");
    if (!container) return; // 🔥 FIX

    container.innerHTML = "";

    authors.forEach(a => {
        container.innerHTML += createAuthorCard(a);
    });
}

const bestsellers = [
    { author: "Doyle", title: "Sherlock Holmes", oldPrice: "Rp75.000", price: "Rp59.250", img: "img/study_in_scarlet.jpg", promo: "-20%" },
    { author: "Dazai", title: "No Longer Human", price: "Rp89.000", img: "img/no_longer_human.jpg" },
    { author: "Dostoevsky", title: "Crime and Punishment", price: "Rp88.000", img: "img/crime_and_punisment.jpg" },
    { author: "Yulia", title: "berharga", oldPrice: "Rp75.000", price: "Rp90.000", img: "img/footer.jpeg", promo: "-20%" }
];

function createBookCard(book, index) {
    return `
        <a href="detail.html?id=${index}" class="book-link">
            <div class="book-card">
                <div class="card-img">
                    <img src="${book.img}">
                    ${book.promo ? `<span class="promo-badge">${book.promo}</span>` : ""}
                    <i class='bx bxs-heart heart-icon'></i>
                </div>
                <p class="author-text">${book.author}</p>
                <h6>${book.title}</h6>
                <p class="price">
                    ${book.price}
                    ${book.oldPrice ? `<span class="old-price">${book.oldPrice}</span>` : ""}
                </p>
            </div>
        </a>
    `;
}

function renderBestsellers() {
    const container = document.getElementById("bestsellerList");
    if (!container) return; // 🔥 FIX

    container.innerHTML = "";

    bestsellers.forEach((book, i) => {
        container.innerHTML += createBookCard(book, i);
    });
}

const thriller = [
    { author: "Tere Liye", title: "Sang Eksekutor", price: "Rp109.000", img: "img/book4.jpg" },
    { author: "Uketsu", title: "Teka-Teki Rumah Aneh", price: "Rp96.000", img: "img/book5.jpg" },
    { author: "Agatha Christie", title: "And Then There Were None", price: "Rp90.000", img: "img/book6.jpg" }
];

function renderThriller() {
    const container = document.getElementById("thrillerList");
    if (!container) return; // 🔥 FIX

    container.innerHTML = "";

    thriller.forEach(book => {
        container.innerHTML += `
            <div class="book-card">
                <div class="card-img">
                    <img src="${book.img}">
                    <i class='bx bxs-heart heart-icon'></i>
                </div>
                <p class="author-text">${book.author}</p>
                <h6>${book.title}</h6>
                <p class="price">${book.price}</p>
            </div>
        `;
    });
}

let quotes = [];
let quoteIndex = 0;

function showQuote() {
    if (quotes.length === 0) return;

    const textEl = document.getElementById("quoteText");
    const authorEl = document.getElementById("quoteAuthor");

    if (!textEl || !authorEl) return; // 🔥 FIX

    textEl.innerText = quotes[quoteIndex].text;
    authorEl.innerText = "— " + quotes[quoteIndex].author;

    quoteIndex++;
    if (quoteIndex >= quotes.length) {
        quoteIndex = 0;
    }
}

function loadQuotes() {
    const textEl = document.getElementById("quoteText");
    if (!textEl) return; // 🔥 FIX (biar gak jalan di detail)

    fetch("getquotes.php")
        .then(res => res.json())
        .then(data => {
            quotes = data;
            showQuote();
            setInterval(showQuote, 4000);
        })
        .catch(err => console.log("error ambil quotes:", err));
}

const searchBtn = document.querySelector('#searchBtn');
const searchBox = document.querySelector('.search-box');

if (searchBtn && searchBox) {
    searchBtn.addEventListener('click', function(e) {
        e.preventDefault();
        searchBox.classList.toggle('active');
    });
}

document.addEventListener("DOMContentLoaded", function() {
    renderAuthors();
    renderBestsellers();
    renderThriller();
    loadQuotes();
});
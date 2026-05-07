const params = new URLSearchParams(window.location.search);
const kategori = params.get("nama") || "semua";

const bukuPerKategori = {
    thriller: [
        { id: null, author: "Tere Liye", title: "Sang Eksekutor", price: "Rp109.000", img: "img/book4.jpg" },
        { id: null, author: "Uketsu", title: "Teka-Teki Rumah Aneh", price: "Rp96.000", img: "img/book5.jpg" },
        { id: null, author: "Agatha Christie", title: "And Then There Were None", price: "Rp90.000", img: "img/book6.jpg" }
    ],
    romance: [],
    horror: [],
    mystery: [
        { id: 0, author: "Doyle", title: "Sherlock Holmes", price: "Rp59.250", oldPrice: "Rp75.000", img: "img/study_in_scarlet.jpg", promo: "-20%" }
    ],
    angst: [
        { id: 1, author: "Dazai Osamu", title: "No Longer Human", price: "Rp89.000", img: "img/no_longer_human.jpg" },
        { id: 2, author: "Dostoevsky", title: "Crime and Punishment", price: "Rp88.000", img: "img/crime_and_punisment.jpg" }
    ]
};

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();

    const key = kategori.toLowerCase();
    const list = bukuPerKategori[key] || [];

    document.getElementById("kategoriTitle").innerText = kategori.toUpperCase();

    const container = document.getElementById("kategoriList");
    const emptyState = document.getElementById("emptyKategori");

    if (list.length === 0) {
        emptyState.style.display = "flex";
        container.innerHTML = "";
        return;
    }

    emptyState.style.display = "none";
    container.innerHTML = "";

    list.forEach(book => {
        const linkStart = book.id !== null
            ? `<a href="detail.html?id=${book.id}" class="book-link">`
            : `<a href="#" class="book-link">`;

        container.innerHTML += `
            ${linkStart}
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
    });
});
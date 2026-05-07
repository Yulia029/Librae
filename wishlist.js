function getWishlist() {
    return JSON.parse(localStorage.getItem("libraewishlist")) || [];
}

function saveWishlist(data) {
    localStorage.setItem("libraewishlist", JSON.stringify(data));
}

function toggleWishlist(book) {
    let list = getWishlist();
    const index = list.findIndex(b => b.id === book.id);

    if (index === -1) {
        list.push(book);
        saveWishlist(list);
        return true; // ditambahkan
    } else {
        list.splice(index, 1);
        saveWishlist(list);
        return false; // dihapus
    }
}

function isInWishlist(id) {
    return getWishlist().some(b => b.id === id);
}

function renderWishlist() {
    const container = document.getElementById("wishlistGrid");
    const emptyState = document.getElementById("emptyWishlist");
    if (!container) return;

    const list = getWishlist();

    if (list.length === 0) {
        emptyState.style.display = "flex";
        container.innerHTML = "";
        return;
    }

    emptyState.style.display = "none";
    container.innerHTML = "";

    list.forEach(book => {
        container.innerHTML += `
            <div class="wishlist-card">
                <a href="detail.html?id=${book.id}" class="wishlist-img-wrap">
                    <img src="${book.img}" alt="${book.title}">
                    <button class="wishlist-heart active" onclick="removeFromWishlist(event, ${book.id})">
                        <i class='bx bxs-heart'></i>
                    </button>
                </a>
                <div class="wishlist-info">
                    <p class="wishlist-author">${book.author}</p>
                    <h6 class="wishlist-title">${book.title}</h6>
                    <p class="wishlist-price">${book.price}</p>
                </div>
            </div>
        `;
    });
}

function removeFromWishlist(e, id) {
    e.preventDefault();
    e.stopPropagation();
    let list = getWishlist();
    list = list.filter(b => b.id !== id);
    saveWishlist(list);
    renderWishlist();
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();
    renderWishlist();
});
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const book = books.find(b => b.id === id);

let orderQty = 1;
let rawPrice = 0;

document.addEventListener("DOMContentLoaded", function () {

    if (!book) {
        document.body.innerHTML = "<h2 style='text-align:center;padding:60px;color:#721C24'>Data buku tidak ditemukan</h2>";
        return;
    }

    rawPrice = parseInt(book.price.replace(/[^0-9]/g, ""));

    document.getElementById("orderImg").src = book.img;
    document.getElementById("orderTitle").innerText = book.title;
    document.getElementById("orderAuthor").innerText = book.author;
    document.getElementById("orderPrice").innerText = book.price;

    updateOrderSubtotal();
    updateCartBadge();
});

function changeOrderQty(delta) {
    orderQty += delta;
    if (orderQty < 0) orderQty = 0;

    document.getElementById("orderQty").innerText = orderQty;
    updateOrderSubtotal();
}

function updateOrderSubtotal() {
    const subtotal = orderQty * rawPrice;
    document.getElementById("orderSubtotal").innerText = "Rp" + subtotal.toLocaleString("id-ID");
}

document.querySelector(".order-checkout-btn").addEventListener("click", function () {
    window.location.href = `checkout.html?id=${book.id}&qty=${orderQty}`;
});
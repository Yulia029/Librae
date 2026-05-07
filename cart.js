function getCart() {
    return JSON.parse(localStorage.getItem("libraecart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("libraecart", JSON.stringify(cart));
}

function formatRupiah(num) {
    return "Rp" + num.toLocaleString("id-ID");
}

function updateCartBadge() {
    const cart = getCart();
    const total = cart.reduce((a, b) => a + b.qty, 0);

    const oldBadge = document.querySelector(".cart-badge");
    if (oldBadge) oldBadge.remove();

    if (total > 0) {
        const cartIcon = document.querySelector('.bx-cart').parentElement;
        if (!cartIcon) return;

        cartIcon.style.position = "relative";

        const badge = document.createElement("span");
        badge.classList.add("cart-badge");
        badge.innerText = total;
        cartIcon.appendChild(badge);
    }
}

function renderCart() {
    const cart = getCart();
    const emptyState = document.getElementById("emptyState");
    const cartContent = document.getElementById("cartContent");
    const cartList = document.getElementById("cartList");

    if (!emptyState) return;

    if (cart.length === 0) {
        emptyState.style.display = "flex";
        cartContent.style.display = "none";
        updateCartBadge();
        return;
    }

    emptyState.style.display = "none";
    cartContent.style.display = "block";
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const subtotal = item.qty * item.rawPrice;

        cartList.innerHTML += `
            <div class="cart-item-wrap">
                <div class="cart-item" data-index="${index}">
                    <input type="checkbox" class="item-check" data-index="${index}">
                    <img class="cart-item-img" src="${item.img}" alt="${item.title}">
                    <div class="cart-item-info">
                        <h6>${item.title}</h6>
                        <small>${item.author}</small>
                        <p class="cart-item-price">Rp${item.rawPrice.toLocaleString("id-ID")}</p>
                        <div class="qty-control">
                            <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
                            <span class="qty-num" id="qty-${index}">${item.qty}</span>
                            <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-btn" onclick="removeItem(${index})">
                        <i class='bx bx-x'></i>
                    </button>
                </div>
                <div class="cart-item-bottom">
                    <span class="subtotal-label">Subtotal</span>
                    <span class="subtotal-value">${formatRupiah(subtotal)}</span>
                </div>
            </div>
        `;
    });

    updateSummary();
    updateCartBadge();
}

function updateSummary() {
    const cart = getCart();
    const totalItem = cart.reduce((a, b) => a + b.qty, 0);
    const totalPrice = cart.reduce((a, b) => a + (b.qty * b.rawPrice), 0);

    document.getElementById("totalItem").innerText = totalItem + " buku";
    document.getElementById("totalPrice").innerText = formatRupiah(totalPrice);
}

function changeQty(index, delta) {
    const cart = getCart();
    cart[index].qty += delta;

    if (cart[index].qty < 1) {
        cart[index].qty = 1;
    }

    saveCart(cart);
    renderCart();
}

function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

function addToCart(book) {
    const cart = getCart();
    const existing = cart.find(item => item.id === book.id);

    if (existing) {
        existing.qty += 1;
    } else {
        const rawPrice = parseInt(book.price.replace(/[^0-9]/g, ""));
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: book.price,
            rawPrice: rawPrice,
            img: book.img,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartBadge();
}

document.addEventListener("DOMContentLoaded", function () {
    renderCart();
    updateCartBadge();

    const selectAll = document.getElementById("selectAll");
    if (selectAll) {
        selectAll.addEventListener("change", function () {
            document.querySelectorAll(".item-check").forEach(cb => {
                cb.checked = this.checked;
            });
        });
    }

    const deleteBtn = document.getElementById("deleteSelected");
    if (deleteBtn) {
        deleteBtn.addEventListener("click", function () {
            const checked = document.querySelectorAll(".item-check:checked");
            if (checked.length === 0) return;

            const indices = Array.from(checked)
                .map(cb => parseInt(cb.dataset.index))
                .sort((a, b) => b - a);

            const cart = getCart();
            indices.forEach(i => cart.splice(i, 1));
            saveCart(cart);
            renderCart();
        });
    }

const checkoutBtn = document.querySelector(".checkout-btn");
if (checkoutBtn && document.getElementById("cartList")) {
    checkoutBtn.addEventListener("click", function () {
        window.location.href = "checkout.html?from=cart";
    });
}

});
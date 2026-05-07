const params = new URLSearchParams(window.location.search);
const from = params.get("from");
const id = parseInt(params.get("id"));
const qty = parseInt(params.get("qty")) || 1;

function formatRupiah(num) {
    return "Rp" + num.toLocaleString("id-ID");
}

function validateForm() {
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("emailCheckout").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const payment = document.querySelector('input[name="payment"]:checked');

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("paymentError").innerText = "";

    if (name === "") {
        document.getElementById("nameError").innerText = "Nama wajib diisi";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").innerText = "Email wajib diisi";
        valid = false;
    } else if (!email.includes("@")) {
        document.getElementById("emailError").innerText = "Format email tidak valid";
        valid = false;
    }

    if (phone === "") {
        document.getElementById("phoneError").innerText = "Nomor HP wajib diisi";
        valid = false;
    }

    if (!payment) {
        document.getElementById("paymentError").innerText = "Pilih metode pembayaran";
        valid = false;
    }

    return { valid, name, email, phone, payment };
}

document.addEventListener("DOMContentLoaded", function () {

    updateCartBadge();

    if (from === "cart") {

        const cart = getCart();

        if (!cart || cart.length === 0) {
            document.body.innerHTML = "<h2 style='text-align:center;padding:60px;color:#721C24'>Cart kosong</h2>";
            return;
        }

        const subtotal = cart.reduce((a, b) => a + b.qty * b.rawPrice, 0);
        const shipping = 0;
        const total = subtotal + shipping;

        const summaryItemList = document.getElementById("summaryItemList");
        summaryItemList.innerHTML = "";

        cart.forEach(item => {
            summaryItemList.innerHTML += `
                <div class="summary-item">
                    <img src="${item.img}" class="summary-img">
                    <div class="summary-info">
                        <h6>${item.title}</h6>
                        <p style="font-size:12px;color:#999;margin:0 0 4px;">${item.author}</p>
                        <p>x${item.qty} — ${formatRupiah(item.qty * item.rawPrice)}</p>
                    </div>
                </div>
                <div class="summary-divider"></div>
            `;
        });

        document.getElementById("checkoutSubtotal").innerText = formatRupiah(subtotal);
        document.getElementById("checkoutShipping").innerText = formatRupiah(shipping);
        document.getElementById("checkoutTotal").innerText = formatRupiah(total);

        document.getElementById("checkoutBtn").addEventListener("click", function () {
            const { valid, name, payment } = validateForm();

            if (valid) {
                localStorage.removeItem("lastOrder");

                const orderData = {
                    source: "cart",
                    items: cart,
                    total: total,
                    payment: payment.value,
                    name: name
                };

                localStorage.setItem("lastOrder", JSON.stringify(orderData));
                localStorage.removeItem("libraecart");
                window.location.href = "success.html";
            }
        });

    } else {

        const book = books.find(b => b.id === id);

        if (!book) {
            document.body.innerHTML = "<h2 style='text-align:center;padding:60px;color:#721C24'>Data tidak ditemukan</h2>";
            return;
        }

        const rawPrice = parseInt(book.price.replace(/[^0-9]/g, ""));
        const subtotal = rawPrice * qty;
        const shipping = 0;
        const total = subtotal + shipping;

        const summaryItemList = document.getElementById("summaryItemList");
        summaryItemList.innerHTML = `
            <div class="summary-item">
                <img src="${book.img}" class="summary-img">
                <div class="summary-info">
                    <h6>${book.title}</h6>
                    <p style="font-size:12px;color:#999;margin:0 0 4px;">${book.author}</p>
                    <p>${book.price}</p>
                </div>
            </div>
            <div class="summary-divider"></div>
        `;

        document.getElementById("checkoutSubtotal").innerText = formatRupiah(subtotal);
        document.getElementById("checkoutShipping").innerText = formatRupiah(shipping);
        document.getElementById("checkoutTotal").innerText = formatRupiah(total);
        document.getElementById("checkoutBtn").addEventListener("click", function () {
            const { valid, name, payment } = validateForm();

            if (valid) {
                localStorage.removeItem("lastOrder");

                const orderData = {
                    source: "order",
                    items: [{
                        title: book.title,
                        author: book.author,
                        img: book.img,
                        qty: qty,
                        rawPrice: rawPrice
                    }],
                    total: total,
                    payment: payment.value,
                    name: name
                };

                localStorage.setItem("lastOrder", JSON.stringify(orderData));
                window.location.href = "success.html";
            }
        });
    }

});
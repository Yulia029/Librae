function formatRupiah(num) {
    return "Rp" + num.toLocaleString("id-ID");
}

function generateOrderNumber() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "LB-";
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function formatPayment(val) {
    if (val === "bank") return "Bank Transfer";
    if (val === "ewallet") return "E-Wallet";
    if (val === "cod") return "Cash On Delivery";
    return val;
}

function simpanTransaksi(order, orderNumber) {
    const list = JSON.parse(localStorage.getItem("libraetransaksi")) || [];

    list.push({
        orderNumber: orderNumber,
        date: new Date().toISOString(),
        items: order.items,
        total: order.total,
        payment: order.payment,
        name: order.name,
        status: "diproses"
    });

    localStorage.setItem("libraetransaksi", JSON.stringify(list));
}

document.addEventListener("DOMContentLoaded", function () {

    updateCartBadge();

    const raw = localStorage.getItem("lastOrder");

    if (!raw) {
        document.querySelector(".success-wrapper").innerHTML = `
            <div style="text-align:center;padding:60px;">
                <h2 style="color:#721C24;font-family:Georgia,serif;font-weight:normal;margin-bottom:24px;">
                    Tidak ada data pesanan.
                </h2>
                <a href="index.html"
                   style="padding:13px 34px;background:#721C24;color:white;border-radius:30px;
                          text-decoration:none;font-size:12px;letter-spacing:2px;font-family:Segoe UI,sans-serif;">
                    KEMBALI KE HOME
                </a>
            </div>
        `;
        return;
    }

    const order = JSON.parse(raw);
    const orderNumber = generateOrderNumber();

    simpanTransaksi(order, orderNumber);

    document.getElementById("successName").innerText = order.name;
    document.getElementById("orderNumber").innerText = orderNumber;
    document.getElementById("successPayment").innerText = formatPayment(order.payment);
    document.getElementById("successTotal").innerText = formatRupiah(order.total);

    const itemList = document.getElementById("successItemList");
    itemList.innerHTML = "";

    order.items.forEach(item => {
        itemList.innerHTML += `
            <div class="success-item">
                <img src="${item.img}" class="success-item-img">
                <div class="success-item-info">
                    <h6>${item.title}</h6>
                    <small>${item.author}</small>
                    <p>x${item.qty} — ${formatRupiah(item.qty * item.rawPrice)}</p>
                </div>
            </div>
        `;
    });

    localStorage.removeItem("lastOrder");

});
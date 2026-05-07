function formatRupiah(num) {
    return "Rp" + num.toLocaleString("id-ID");
}

function formatPayment(val) {
    if (val === "bank") return "Bank Transfer";
    if (val === "ewallet") return "E-Wallet";
    if (val === "cod") return "Cash On Delivery";
    return val;
}

function formatTanggal(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function getTransaksi() {
    return JSON.parse(localStorage.getItem("libraetransaksi")) || [];
}

function saveTransaksi(data) {
    localStorage.setItem("libraetransaksi", JSON.stringify(data));
}

function renderTransaksi(filter = "semua") {
    const list = getTransaksi();
    const container = document.getElementById("transaksiList");
    const emptyState = document.getElementById("emptyTransaksi");

    if (!container) return;

    
    const filtered = filter === "semua"
        ? list
        : list.filter(t => t.status === filter);

    if (filtered.length === 0) {
        emptyState.style.display = "flex";
        container.innerHTML = "";
        return;
    }

    emptyState.style.display = "none";
    container.innerHTML = "";

    const sorted = [...filtered].reverse();

    sorted.forEach(trx => {
        const itemsHTML = trx.items.map(item => `
            <div class="transaksi-item">
                <img src="${item.img}" class="transaksi-item-img">
                <div class="transaksi-item-info">
                    <h6>${item.title}</h6>
                    <small>${item.author}</small>
                    <p>x${item.qty} — ${formatRupiah(item.qty * item.rawPrice)}</p>
                </div>
            </div>
        `).join("");

        const statusClass = `status-${trx.status}`;
        const statusLabel = trx.status.charAt(0).toUpperCase() + trx.status.slice(1);

        container.innerHTML += `
            <div class="transaksi-card" data-status="${trx.status}">

                <div class="transaksi-header">
                    <div>
                        <div class="order-num">${trx.orderNumber}</div>
                        <div class="order-date">${formatTanggal(trx.date)} · ${formatPayment(trx.payment)}</div>
                    </div>
                    <span class="status-badge ${statusClass}">${statusLabel}</span>
                </div>

                <div class="transaksi-body">
                    ${itemsHTML}
                </div>

                <div class="transaksi-footer">
                    <div class="transaksi-total">
                        Total: <span>${formatRupiah(trx.total)}</span>
                    </div>

                </div>

            </div>
        `;
    });
}

function initFilter() {
    const btns = document.querySelectorAll(".filter-btn");
    btns.forEach(btn => {
        btn.addEventListener("click", function () {
            btns.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            renderTransaksi(this.dataset.filter);
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();
    renderTransaksi();
    initFilter();
});
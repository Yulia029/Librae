let adminBooks = books ? [...books] : [];
let editingId = null;
let deletingId = null;

function initNav() {
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove("active"));
            this.classList.add("active");

            const page = this.dataset.page;
            document.querySelectorAll(".admin-page").forEach(p => p.classList.remove("active"));
            document.getElementById("page-" + page).classList.add("active");
        });
    });
}

function renderBookTable(tbodyId) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    tbody.innerHTML = "";

    if (adminBooks.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;padding:40px;color:#bbb;letter-spacing:1px;font-size:13px;">
                    Belum ada data buku
                </td>
            </tr>
        `;
        return;
    }

    adminBooks.forEach(book => {
        const imgEl = book.img
            ? `<img src="${book.img}" class="tbl-cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
            : "";
        const placeholder = `<div class="tbl-cover-placeholder" ${book.img ? 'style="display:none"' : ""}><i class='bx bx-image'></i></div>`;

        tbody.innerHTML += `
            <tr>
                <td>
                    ${imgEl}
                    ${placeholder}
                </td>
                <td style="font-family:'Georgia',serif;font-size:14px;">${book.title}</td>
                <td>${book.author}</td>
                <td style="font-weight:600;color:#721C24;">${book.price}</td>
                <td>
                    <button class="btn-edit" onclick="openEdit(${book.id})">Edit</button>
                    <button class="btn-hapus" onclick="openHapus(${book.id})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function updateStats() {
    const el = document.getElementById("statTotalBuku");
    if (el) el.innerText = adminBooks.length;
}

function openAddModal() {
    editingId = null;
    document.getElementById("modalBookTitle").innerText = "Add Book";
    document.getElementById("inputTitle").value = "";
    document.getElementById("inputAuthor").value = "";
    document.getElementById("inputPrice").value = "";
    document.getElementById("inputImg").value = "";
    document.getElementById("inputDesc").value = "";
    clearErrors();
    document.getElementById("modalBook").classList.add("show");
}

function openEdit(id) {
    const book = adminBooks.find(b => b.id === id);
    if (!book) return;

    editingId = id;
    document.getElementById("modalBookTitle").innerText = "Edit Book";
    document.getElementById("inputTitle").value = book.title;
    document.getElementById("inputAuthor").value = book.author;
    document.getElementById("inputPrice").value = book.price;
    document.getElementById("inputImg").value = book.img || "";
    document.getElementById("inputDesc").value = book.desc || "";
    clearErrors();
    document.getElementById("modalBook").classList.add("show");
}

function openHapus(id) {
    deletingId = id;
    document.getElementById("modalHapus").classList.add("show");
}

function clearErrors() {
    document.getElementById("errTitle").innerText = "";
    document.getElementById("errAuthor").innerText = "";
    document.getElementById("errPrice").innerText = "";
    document.getElementById("errImg").innerText = "";
}

function saveBook() {
    clearErrors();

    const title  = document.getElementById("inputTitle").value.trim();
    const author = document.getElementById("inputAuthor").value.trim();
    const price  = document.getElementById("inputPrice").value.trim();
    const img    = document.getElementById("inputImg").value.trim();
    const desc   = document.getElementById("inputDesc").value.trim();

    let valid = true;

    if (!title)  { document.getElementById("errTitle").innerText  = "Judul wajib diisi"; valid = false; }
    if (!author) { document.getElementById("errAuthor").innerText = "Author wajib diisi"; valid = false; }
    if (!price)  { document.getElementById("errPrice").innerText  = "Harga wajib diisi"; valid = false; }

    if (!valid) return;

    if (editingId !== null) {
        const idx = adminBooks.findIndex(b => b.id === editingId);
        if (idx !== -1) {
            adminBooks[idx] = { ...adminBooks[idx], title, author, price, img, desc };
        }
    } else {
        const newId = adminBooks.length > 0
            ? Math.max(...adminBooks.map(b => b.id)) + 1
            : 0;

        adminBooks.push({ id: newId, title, author, price, img, desc });
    }

    document.getElementById("modalBook").classList.remove("show");
    renderBookTable("bookTableBody");
    renderBookTable("bookTableBody2");
    updateStats();
}

function confirmHapus() {
    adminBooks = adminBooks.filter(b => b.id !== deletingId);
    deletingId = null;
    document.getElementById("modalHapus").classList.remove("show");
    renderBookTable("bookTableBody");
    renderBookTable("bookTableBody2");
    updateStats();
}

function renderUserTable() {
    const tbody = document.getElementById("userTableBody");
    if (!tbody) return;
     
    const users = [
        { name: "Yulia Narefa", email: "narevayulia91@gmail.com" },
        { name: "Admin Librae", email: "admin@librae.com" }
    ];

    tbody.innerHTML = "";
    users.forEach((u, i) => {
        tbody.innerHTML += `
            <tr>
                <td style="font-weight:500;">${u.name}</td>
                <td style="color:#999;">${u.email}</td>
                <td>
                    <button class="btn-hapus">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function renderAuthorTable() {
    const tbody = document.getElementById("authorTableBody");
    if (!tbody) return;

    tbody.innerHTML = "";

    const authorList = typeof authors !== "undefined" ? authors : [];

    authorList.forEach(a => {
        tbody.innerHTML += `
            <tr>
                <td>
                    <img src="${a.img}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #d6c2a1;"
                         onerror="this.style.background='#f0ebe3'">
                </td>
                <td style="font-family:'Georgia',serif;font-size:14px;">${a.fullName}</td>
                <td style="color:#999;">${a.country}</td>
                <td>
                    <button class="btn-hapus">Hapus</button>
                </td>
            </tr>
        `;
    });
}

document.addEventListener("DOMContentLoaded", function () {

    initNav();
    renderBookTable("bookTableBody");
    renderBookTable("bookTableBody2");
    renderUserTable();
    renderAuthorTable();
    updateStats();

    document.getElementById("openAddModal").addEventListener("click", openAddModal);
    document.getElementById("openAddModal2").addEventListener("click", openAddModal);

    document.getElementById("closeModal").addEventListener("click", function () {
        document.getElementById("modalBook").classList.remove("show");
    });
    document.getElementById("cancelModal").addEventListener("click", function () {
        document.getElementById("modalBook").classList.remove("show");
    });

    document.getElementById("saveBook").addEventListener("click", saveBook);

    document.getElementById("closeHapus").addEventListener("click", function () {
        document.getElementById("modalHapus").classList.remove("show");
    });
    document.getElementById("cancelHapus").addEventListener("click", function () {
        document.getElementById("modalHapus").classList.remove("show");
    });
    document.getElementById("confirmHapus").addEventListener("click", confirmHapus);

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", function (e) {
            if (e.target === this) this.classList.remove("show");
        });
    });

});
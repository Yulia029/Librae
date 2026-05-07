function getUser() {
    return JSON.parse(localStorage.getItem("libraeuser")) || null;
}

function saveUser(user) {
    localStorage.setItem("libraeuser", JSON.stringify(user));
}

function logout() {
    localStorage.removeItem("libraeuser");
    window.location.href = "login.html";
}

function initDropdown() {
    const userBtn = document.getElementById("userBtn");
    const dropdown = document.getElementById("userDropdown");
    const dropdownName = document.getElementById("dropdownName");
    const logoutBtn = document.getElementById("logoutBtn");

    if (!userBtn || !dropdown) return;

    const user = getUser();

    if (user) {
        if (dropdownName) dropdownName.innerText = "Halo, " + user.name + "!";

        userBtn.removeAttribute("href");
        userBtn.style.cursor = "pointer";

        userBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            dropdown.classList.toggle("show");
        });

        document.addEventListener("click", function (e) {
            if (!userBtn.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.remove("show");
            }
        });

        if (logoutBtn) {
            logoutBtn.addEventListener("click", function (e) {
                e.preventDefault();
                logout();
            });
        }

    } else {
        dropdown.style.display = "none !important";
        dropdown.remove(); 
        userBtn.href = "login.html";
    }
}

function initProfilePage() {
    const user = getUser();

    const profileName = document.getElementById("profileName");
    if (!profileName) return; 

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("profileName").innerText = user.name;
    document.getElementById("profileEmail").innerText = user.email;
    document.getElementById("avatarInitial").innerText = user.name.charAt(0).toUpperCase();

    const editBtn = document.getElementById("editBtn");
    const editCard = document.getElementById("editCard");
    const cancelEdit = document.getElementById("cancelEdit");
    const saveEdit = document.getElementById("saveEdit");

    editBtn.addEventListener("click", function () {
        editCard.style.display = "block";
        document.getElementById("editName").value = user.name;
        document.getElementById("editEmail").value = user.email;
        editBtn.style.display = "none";
    });

    cancelEdit.addEventListener("click", function () {
        editCard.style.display = "none";
        editBtn.style.display = "inline-flex";
        document.getElementById("editNameError").innerText = "";
        document.getElementById("editEmailError").innerText = "";
    });

    saveEdit.addEventListener("click", function () {
        const newName = document.getElementById("editName").value.trim();
        const newEmail = document.getElementById("editEmail").value.trim();

        let valid = true;
        document.getElementById("editNameError").innerText = "";
        document.getElementById("editEmailError").innerText = "";

        if (newName === "") {
            document.getElementById("editNameError").innerText = "Username wajib diisi";
            valid = false;
        }

        if (newEmail === "") {
            document.getElementById("editEmailError").innerText = "Email wajib diisi";
            valid = false;
        } else if (!newEmail.includes("@")) {
            document.getElementById("editEmailError").innerText = "Format email tidak valid";
            valid = false;
        }

        if (valid) {
            user.name = newName;
            user.email = newEmail;
            saveUser(user);

            document.getElementById("profileName").innerText = newName;
            document.getElementById("profileEmail").innerText = newEmail;
            document.getElementById("avatarInitial").innerText = newName.charAt(0).toUpperCase();

            editCard.style.display = "none";
            editBtn.style.display = "inline-flex";
        }
    });

    const logoutBtnProfile = document.getElementById("logoutBtnProfile");
    if (logoutBtnProfile) {
        logoutBtnProfile.addEventListener("click", function (e) {
            e.preventDefault();
            logout();
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();
    initDropdown();
    initProfilePage();
});
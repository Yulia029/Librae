document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();

    const submitBtn = document.getElementById("contactSubmit");

    submitBtn.addEventListener("click", function () {

        document.getElementById("nameError").innerText = "";
        document.getElementById("emailError").innerText = "";
        document.getElementById("subjectError").innerText = "";
        document.getElementById("messageError").innerText = "";
        document.getElementById("contactSuccess").style.display = "none";

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        let valid = true;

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

        if (!subject) {
            document.getElementById("subjectError").innerText = "Pilih subject terlebih dahulu";
            valid = false;
        }

        if (message === "") {
            document.getElementById("messageError").innerText = "Pesan wajib diisi";
            valid = false;
        }

        if (valid) {
            document.getElementById("contactName").value = "";
            document.getElementById("contactEmail").value = "";
            document.getElementById("contactSubject").value = "";
            document.getElementById("contactMessage").value = "";
            document.getElementById("contactSuccess").style.display = "flex";
        }
    });
});
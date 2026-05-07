const toggles = document.querySelectorAll(".toggle");

toggles.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.classList.contains("active")) {
            btn.classList.remove("active");
        } else {
            toggles.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        }

        const selectedRole = btn.innerText.trim();

        if (selectedRole === "Admin") {
            document.querySelector(".or").style.display = "none";
            document.querySelector(".signup").style.display = "none";
        } else {
            document.querySelector(".or").style.display = "block";
            document.querySelector(".signup").style.display = "block";
        }
    });
});

const switchBtn = document.getElementById("switchBtn");
const usernameField = document.getElementById("usernameField");
const roleSwitch = document.getElementById("roleSwitch");
const formTitle = document.getElementById("formTitle");
const formSub = document.getElementById("formSub");
const switchText = document.getElementById("switchText");
const leftText = document.getElementById("leftText");
const submitBtn = document.getElementById("submitBtn");

let isLogin = true;

function resetFormState() {
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("usernameError").innerText = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("username").value = "";
}

switchBtn.addEventListener("click", function(e) {
    e.preventDefault();

    resetFormState();

    if (isLogin) {
        usernameField.style.display = "block";
        roleSwitch.style.display = "none";
        formTitle.innerText = "SIGN UP";
        formSub.innerText = "Make your Librae account";
        switchText.innerText = "Already have an account?";
        switchBtn.innerText = "Sign In";
        leftText.innerHTML = "Sign up to continue your reading<br>journey";
        submitBtn.innerText = "SIGN UP";
        isLogin = false;
    } else {
        usernameField.style.display = "none";
        roleSwitch.style.display = "flex";
        formTitle.innerText = "SIGN IN";
        formSub.innerText = "Access your Librae account";
        switchText.innerText = "Don't have an account?";
        switchBtn.innerText = "Sign Up";
        leftText.innerHTML = "Sign in to continue your reading<br>journey";
        submitBtn.innerText = "SIGN IN";
        isLogin = true;
    }
});

const form = document.querySelector("form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const username = document.getElementById("username");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const usernameError = document.getElementById("usernameError");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailError.innerText = "";
    passwordError.innerText = "";
    usernameError.innerText = "";

    let valid = true;

    if (email.value === "") {
        emailError.innerText = "Email wajib diisi";
        valid = false;
    } else if (!email.value.includes("@")) {
        emailError.innerText = "Format email tidak valid";
        valid = false;
    }

    if (password.value === "") {
        passwordError.innerText = "Password wajib diisi";
        valid = false;
    } else if (password.value.length < 6) {
        passwordError.innerText = "Password minimal 6 karakter";
        valid = false;
    }

    if (!isLogin) {
        if (username.value === "") {
            usernameError.innerText = "Username wajib diisi";
            valid = false;
        }
    }

    if (!valid) return;

    const activeToggle = document.querySelector(".toggle.active");
    const isAdmin = activeToggle && activeToggle.innerText.trim() === "Admin";

    if (isAdmin) {
        const ADMIN_EMAIL = "admin@librae.com";
        const ADMIN_PASSWORD = "admin123";

        if (email.value !== ADMIN_EMAIL || password.value !== ADMIN_PASSWORD) {
            emailError.innerText = "Email atau password admin salah";
            return;
        }

        localStorage.setItem("libraeadmin", JSON.stringify({ isAdmin: true }));
        window.location.href = "admin.html";
        return;
    }

    const userData = {
        name: isLogin ? email.value.split("@")[0] : username.value,
        email: email.value,
        isLoggedIn: true
    };
    localStorage.setItem("libraeuser", JSON.stringify(userData));
    window.location.href = "index.html";
});
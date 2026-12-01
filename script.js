
/* ===== BACK TO TOP FUNCTION ===== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.innerHTML = "☀️ Light Mode";
    } else {
        darkModeBtn.innerHTML = "🌙 Dark Mode";
    }
});
// Login / Signup Popup
const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");
const authTitle = document.getElementById("authTitle");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");

// Let's Talk button se popup kholna
document.querySelectorAll("a, button").forEach(function (btn) {
    if (btn.textContent.trim().toLowerCase().includes("let's talk")) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            authModal.style.display = "flex";
        });
    }
});

// Popup band karna
closeAuth.addEventListener("click", function () {
    authModal.style.display = "none";
});

// Popup ke bahar click karne par band
authModal.addEventListener("click", function (e) {
    if (e.target === authModal) {
        authModal.style.display = "none";
    }
});

// Login se Signup aur Signup se Login
let isSignup = false;

authSwitch.addEventListener("click", function () {
    isSignup = !isSignup;

    if (isSignup) {
        authTitle.textContent = "Create Account";
        authName.style.display = "block";
        authSubmit.textContent = "Sign Up";
        authSwitch.textContent = "Login";
        authSwitch.parentElement.firstChild.textContent = "Already have an account? ";
    } else {
        authTitle.textContent = "Welcome Back!";
        authName.style.display = "none";
        authSubmit.textContent = "Login";
        authSwitch.textContent = "Sign Up";
        authSwitch.parentElement.firstChild.textContent = "Don't have an account? ";
    }
});
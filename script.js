// ===============================
// MUYERN TRUST CYBERSECURITY
// ===============================

// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (topBtn) {

        if (window.scrollY > 300) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// Copy Signal Username

function copySignal() {

    navigator.clipboard.writeText("muyerntrusted.01");

    alert("Signal username copied:\nmuyerntrusted.01");

}

// Smooth Fade-In Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ===============================
// Navbar Background on Scroll
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 60) {

        navbar.style.background = "rgba(6,15,28,.96)";
        navbar.style.boxShadow = "0 15px 40px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(8,16,30,.82)";
        navbar.style.boxShadow = "0 10px 40px rgba(0,0,0,.35)";

    }

});

// ===============================
// Contact Form
// ===============================

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
            "Thank you for contacting MUYERN TRUST CYBERSECURITY.\n\nYour request has been received. We will respond as soon as possible."
        );

        form.reset();

    });

}

// ===============================
// Button Click Animation
// ===============================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(.96)";

        setTimeout(() => {

            this.style.transform = "";

        }, 150);

    });

});
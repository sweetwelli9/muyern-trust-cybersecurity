document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("nav");
    const topButton = document.getElementById("topBtn");

    // Navbar effect on scroll
    window.addEventListener(
        "scroll",
        () => {
            if (nav) {
                if (window.scrollY > 60) {
                    nav.style.background = "rgba(7, 7, 12, 0.97)";
                    nav.style.boxShadow = "0 24px 70px rgba(0, 0, 0, 0.58)";
                } else {
                    nav.style.background = "rgba(7, 7, 12, 0.88)";
                    nav.style.boxShadow = "0 24px 70px rgba(0, 0, 0, 0.45)";
                }
            }

            if (topButton) {
                topButton.style.display = window.scrollY > 350 ? "flex" : "none";
            }
        },
        { passive: true }
    );

    // Scroll reveal animation
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealElements = document.querySelectorAll(
        ".section-title, .service-card, .about-card, .stat-box, .faq-item"
    );

    if (!reduceMotion && "IntersectionObserver" in window) {
        revealElements.forEach((element, index) => {
            element.style.opacity = "0";
            element.style.transform = "translateY(30px)";
            element.style.transition =
                "opacity 0.75s ease, transform 0.75s ease";
            element.style.transitionDelay = `${(index % 4) * 80}ms`;
        });

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => observer.observe(element));
    }

    // Button press effect
    document
        .querySelectorAll(".btn, .btn-outline, .nav-btn")
        .forEach(button => {
            button.addEventListener("pointerdown", function () {
                this.style.transform = "scale(0.96)";
            });

            const restore = function () {
                this.style.transform = "";
            };

            button.addEventListener("pointerup", restore);
            button.addEventListener("pointerleave", restore);
            button.addEventListener("pointercancel", restore);
        });

    // Back to top
    if (topButton) {
        topButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // FAQ accordion
    document.querySelectorAll(".faq-item").forEach(item => {
        item.addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });
});

// Signal username copy function
async function copySignal() {
    const username = "muyerntrusted.01";

    try {
        await navigator.clipboard.writeText(username);
    } catch {
        const textarea = document.createElement("textarea");
        textarea.value = username;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
    }

    alert(`Signal username copied:\n${username}`);
}
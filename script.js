/* =========================================================
   DAYANAND GUPTA PORTFOLIO
   MAIN JAVASCRIPT
   ========================================================= */


/* ================= MOBILE MENU ================= */

const menu = document.querySelector(".menu");
const links = document.querySelector(".nav-links");

if (menu && links) {

    menu.addEventListener("click", () => {

        const isOpen =
            links.classList.toggle("open");

        menu.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });


    document
        .querySelectorAll(".nav-links a")
        .forEach((link) => {

            link.addEventListener("click", () => {

                links.classList.remove("open");

                menu.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

}


/* ================= SCROLL REVEAL ================= */

const reveals =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "show"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    reveals.forEach((element) => {

        observer.observe(element);

    });

} else {

    /* Fallback for older browsers */

    reveals.forEach((element) => {

        element.classList.add("show");

    });

}


/* ================= CONTACT FORM ================= */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const subject =
                document
                    .getElementById("subject")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            const status =
                document.getElementById(
                    "status"
                );


            /* Validation */

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                status.textContent =
                    "Please complete all fields.";

                return;
            }


            /* Basic email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                status.textContent =
                    "Please enter a valid email address.";

                return;
            }


            /*
                Create email body.

                This uses the visitor's default
                email client.
            */

            const body =
                `Hello Dayanand,\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `${message}`;


            status.textContent =
                "Opening your email client…";


            const mailto =
                "mailto:Dayanand6528@mail.com" +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(body);


            window.location.href =
                mailto;

        }
    );

}


/* ================= CLOSE MENU WITH ESC ================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            links &&
            links.classList.contains("open")
        ) {

            links.classList.remove("open");

            if (menu) {

                menu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menu.focus();

            }

        }

    }
);


/* ================= CURRENT YEAR ================= */

/*
   If you later add an element with:

   <span id="year"></span>

   this will automatically update it.
*/

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
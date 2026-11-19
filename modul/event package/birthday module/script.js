const packages = [

    {
        name: "Basic",

        price: "5 Juta",

        description:
            "Simple birthday celebration",

        features: [

            "Birthday Decoration",
            "Basic Backdrop",
            "Birthday Cake",
            "Sound System",
            "100 Pax Catering",
            "Event Crew"

        ],

        featured: false
    },


    {
        name: "Silver",

        price: "10 Juta",

        description:
            "Fun birthday experience",

        features: [

            "Premium Decoration",
            "Custom Backdrop",
            "Birthday Cake",
            "Sound System",
            "150 Pax Catering",
            "MC",
            "Documentation"

        ],

        featured: false
    },


    {
        name: "Gold",

        price: "18 Juta",

        description:
            "Complete birthday experience",

        features: [

            "Premium Decoration",
            "Custom Theme",
            "Custom Birthday Cake",
            "Premium Sound System",
            "250 Pax Catering",
            "MC",
            "Games",
            "Photo & Video",
            "Entertainment"

        ],

        featured: true
    },


    {
        name: "Premium",

        price: "30 Juta",

        description:
            "Ultimate birthday celebration",

        features: [

            "Luxury Decoration",
            "Full Custom Theme",
            "Luxury Birthday Cake",
            "Premium Sound System",
            "400 Pax Catering",
            "Professional MC",
            "Games & Activities",
            "Photo & Video",
            "Entertainment",
            "Live Music",
            "Digital Invitation"

        ],

        featured: false
    }

];


/* ==================================================
   RENDER PACKAGES
================================================== */

const packageContainer =
    document.getElementById(
        "packageContainer"
    );


function renderPackages() {

    packageContainer.innerHTML = "";


    packages.forEach(pkg => {

        const card =
            document.createElement("div");


        card.className =
            `package-card ${
                pkg.featured
                ? "featured"
                : ""
            }`;


        card.innerHTML = `

            ${
                pkg.featured
                ?
                `
                <div class="package-label">
                    Most Popular
                </div>
                `
                :
                ""
            }


            <h3 class="package-name">
                ${pkg.name}
            </h3>


            <p class="package-description">
                ${pkg.description}
            </p>


            <div class="package-price">

                Rp ${pkg.price}

                <small>
                    /package
                </small>

            </div>


            <ul class="package-features">

                ${
                    pkg.features
                    .map(feature => `
                        <li>
                            ${feature}
                        </li>
                    `)
                    .join("")
                }

            </ul>


            <button
                class="package-button"
                onclick="
                    choosePackage('${pkg.name}')
                ">

                Choose Package

            </button>

        `;


        packageContainer.appendChild(card);

    });

}


renderPackages();



/* ==================================================
   CHOOSE PACKAGE
================================================== */

function choosePackage(packageName) {

    const packageSelect =
        document.getElementById(
            "packageSelect"
        );


    packageSelect.value =
        packageName;


    document
        .getElementById("contact")
        .scrollIntoView({
            behavior: "smooth"
        });

}



/* ==================================================
   NAVBAR
================================================== */

const navbar =
    document.getElementById(
        "navbar"
    );


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);



/* ==================================================
   MOBILE MENU
================================================== */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );


const navMenu =
    document.getElementById(
        "navMenu"
    );


menuToggle.addEventListener(
    "click",
    () => {

        navMenu.classList.toggle(
            "active"
        );

    }
);


document
    .querySelectorAll(".nav-menu a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove(
                    "active"
                );

            }
        );

    });



/* ==================================================
   COUNTDOWN
================================================== */

/*
   GANTI TANGGAL ACARA
*/

const birthdayDate =
    new Date(
        "2026-12-20T19:00:00"
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();


    const distance =
        birthdayDate - now;


    if (distance <= 0) {

        document.getElementById(
            "days"
        ).innerText = "00";


        document.getElementById(
            "hours"
        ).innerText = "00";


        document.getElementById(
            "minutes"
        ).innerText = "00";


        document.getElementById(
            "seconds"
        ).innerText = "00";


        return;
    }


    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                distance %
                (1000 * 60 * 60 * 24)
            )
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (
                distance %
                (1000 * 60 * 60)
            )
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (
                distance %
                (1000 * 60)
            )
            /
            1000
        );


    document.getElementById(
        "days"
    ).innerText =
        String(days)
        .padStart(2, "0");


    document.getElementById(
        "hours"
    ).innerText =
        String(hours)
        .padStart(2, "0");


    document.getElementById(
        "minutes"
    ).innerText =
        String(minutes)
        .padStart(2, "0");


    document.getElementById(
        "seconds"
    ).innerText =
        String(seconds)
        .padStart(2, "0");

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);



/* ==================================================
   FAQ
================================================== */

const faqQuestions =
    document.querySelectorAll(
        ".faq-question"
    );


faqQuestions.forEach(
    question => {

        question.addEventListener(
            "click",
            () => {

                const item =
                    question.parentElement;


                const answer =
                    item.querySelector(
                        ".faq-answer"
                    );


                document
                    .querySelectorAll(
                        ".faq-item"
                    )
                    .forEach(
                        otherItem => {

                            if (
                                otherItem
                                !== item
                            ) {

                                otherItem
                                    .classList
                                    .remove(
                                        "active"
                                    );


                                otherItem
                                    .querySelector(
                                        ".faq-answer"
                                    )
                                    .style
                                    .maxHeight =
                                    null;

                            }

                        }
                    );


                item.classList.toggle(
                    "active"
                );


                if (
                    item.classList.contains(
                        "active"
                    )
                ) {

                    answer.style.maxHeight =
                        answer.scrollHeight
                        + "px";

                } else {

                    answer.style.maxHeight =
                        null;

                }

            }
        );

    }
);



/* ==================================================
   WHATSAPP FORM
================================================== */

const contactForm =
    document.getElementById(
        "contactForm"
    );


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value;


        const phone =
            document.getElementById(
                "phone"
            ).value;


        const selectedPackage =
            document.getElementById(
                "packageSelect"
            ).value;


        const theme =
            document.getElementById(
                "theme"
            ).value;


        const message =
            document.getElementById(
                "message"
            ).value;


        /*
            GANTI NOMOR INI
        */

        const businessNumber =
            "6281234567890";


        const whatsappMessage =

`Halo Celebrate Birthday 🎉

Saya ingin konsultasi mengenai birthday package.

Nama:
${name}

Nomor WhatsApp:
${phone}

Package:
${selectedPackage || "Belum memilih"}

Tema Birthday:
${theme || "Belum menentukan"}

Pesan:
${message || "-"}

Mohon informasi lebih lanjut mengenai package dan ketersediaannya.

Terima kasih.`;


        const whatsappURL =
            `https://wa.me/${businessNumber}?text=${
                encodeURIComponent(
                    whatsappMessage
                )
            }`;


        window.open(
            whatsappURL,
            "_blank"
        );

    }
);



/* ==================================================
   SCROLL REVEAL
================================================== */

const revealElements =
    document.querySelectorAll(
        `
        .service-card,
        .package-card,
        .testimonial-card,
        .gallery-item
        `
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";


                        entry.target.style.transform =
                            "translateY(0)";


                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    element => {

        element.style.opacity =
            "0";


        element.style.transform =
            "translateY(30px)";


        element.style.transition =
            "opacity .7s ease, transform .7s ease";


        observer.observe(
            element
        );

    }
);
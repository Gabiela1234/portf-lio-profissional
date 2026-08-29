javascript
/* =========================================================
   PORTFÓLIO — GABRIELA DO NASCIMENTO LINO
   SCRIPT.JS COMPLETO
========================================================= */


/* =========================================================
   AGUARDA O HTML CARREGAR
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTOS PRINCIPAIS
    ====================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    const menuButton =
        document.querySelector(".menu-button");

    const nav =
        document.querySelector(".nav");

    const navLinks =
        document.querySelectorAll(".nav a");

    const heroPhoto =
        document.querySelector(".hero-photo img");



    /* =====================================================
       1. EFEITO CARROSSEL / REVEAL AO ROLAR
    ====================================================== */

    const revealObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                    } else {

                        /*
                         * Remove a classe quando o elemento
                         * sai da tela.
                         *
                         * Isso permite que a animação aconteça
                         * novamente quando o usuário voltar.
                         */

                        entry.target.classList.remove("active");

                    }

                });

            },

            {
                threshold: 0.15,

                rootMargin:
                    "0px 0px -80px 0px"
            }

        );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });



    /* =====================================================
       2. MENU MOBILE
    ====================================================== */

    if (menuButton && nav) {


        menuButton.addEventListener("click", () => {

            nav.classList.toggle("active");

            menuButton.classList.toggle("active");

        });


    }



    /* =====================================================
       3. FECHAR MENU AO CLICAR EM UM LINK
    ====================================================== */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");

            menuButton?.classList.remove("active");

        });

    });



    /* =====================================================
       4. ROLAGEM SUAVE
    ====================================================== */

    navLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (!targetId ||
                !targetId.startsWith("#")) {

                return;

            }


            const target =
                document.querySelector(targetId);

            if (!target) {

                return;

            }


            event.preventDefault();


            const headerHeight =
                document.querySelector(".header")
                    ?.offsetHeight || 0;


            const targetPosition =
                target.getBoundingClientRect().top
                +
                window.scrollY
                -
                headerHeight;


            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });



    /* =====================================================
       5. CURSOR PERSONALIZADO
    ====================================================== */

    /*
     * Só ativa em dispositivos com mouse.
     * No celular não criamos cursor.
     */

    if (
        window.matchMedia(
            "(pointer: fine)"
        ).matches
    ) {


        const cursor =
            document.createElement("div");


        cursor.classList.add(
            "custom-cursor"
        );


        document.body.appendChild(cursor);


        let mouseX = 0;

        let mouseY = 0;

        let cursorX = 0;

        let cursorY = 0;


        document.addEventListener(
            "mousemove",
            (event) => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;

            }
        );


        /*
         * Movimento suave do cursor.
         */

        function animateCursor() {

            cursorX +=
                (mouseX - cursorX)
                * 0.18;

            cursorY +=
                (mouseY - cursorY)
                * 0.18;


            cursor.style.transform =
                `translate(
                    ${cursorX}px,
                    ${cursorY}px
                ) translate(-50%, -50%)`;


            requestAnimationFrame(
                animateCursor
            );

        }


        animateCursor();



        /* =================================================
           ELEMENTOS INTERATIVOS
        ================================================== */

        const interactiveElements =
            document.querySelectorAll(
                "a, button, .skill-card, .case-card, .education-card, .tool"
            );


        interactiveElements.forEach(
            (element) => {


                element.addEventListener(
                    "mouseenter",
                    () => {

                        cursor.classList.add(
                            "cursor-active"
                        );

                    }
                );


                element.addEventListener(
                    "mouseleave",
                    () => {

                        cursor.classList.remove(
                            "cursor-active"
                        );

                    }
                );


            }
        );


    }



    /* =====================================================
       6. MOVIMENTO SUTIL DA FOTO
    ====================================================== */

    if (heroPhoto) {


        window.addEventListener(
            "scroll",
            () => {

                const scroll =
                    window.scrollY;


                /*
                 * Movimento extremamente suave.
                 * Evita deixar a foto "pulando".
                 */

                if (scroll < window.innerHeight) {

                    heroPhoto.style.transform =
                        `translateY(
                            ${scroll * 0.08}px
                        ) scale(1.03)`;

                }

            },

            {
                passive: true
            }

        );


    }



    /* =====================================================
       7. PARALLAX SUAVE NOS NÚMEROS DAS SEÇÕES
    ====================================================== */

    const sectionNumbers =
        document.querySelectorAll(
            ".section-number"
        );


    window.addEventListener(
        "scroll",
        () => {

            const scroll =
                window.scrollY;


            sectionNumbers.forEach(
                (number) => {

                    const rect =
                        number.getBoundingClientRect();


                    const distance =
                        rect.top -
                        window.innerHeight / 2;


                    const movement =
                        distance * -0.035;


                    number.style.transform =
                        `translateY(
                            ${movement}px
                        )`;

                }
            );

        },

        {
            passive: true
        }

    );



    /* =====================================================
       8. EFEITO 3D MUITO SUTIL NOS CARDS
    ====================================================== */

    const cards =
        document.querySelectorAll(
            ".skill-card, .case-card, .education-card"
        );


    cards.forEach((card) => {


        card.addEventListener(
            "mousemove",
            (event) => {

                /*
                 * Não aplica efeito em telas pequenas.
                 */

                if (
                    window.innerWidth <= 768
                ) {

                    return;

                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    (y - centerY)
                    / 35;


                const rotateY =
                    (centerX - x)
                    / 35;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );


    });



    /* =====================================================
       9. ANIMAÇÃO DOS NÚMEROS
    ====================================================== */

    const sectionNumberElements =
        document.querySelectorAll(
            ".section-number"
        );


    sectionNumberElements.forEach(
        (number, index) => {

            number.style.transition =
                "opacity 1s ease, transform 0.8s ease";


            number.style.transitionDelay =
                `${index * 0.05}s`;

        }
    );



    /* =====================================================
       10. DESTAQUE DO MENU CONFORME A SEÇÃO
    ====================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const menuObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {


                            navLinks.forEach(
                                (link) => {

                                    link.classList.remove(
                                        "current"
                                    );

                                }
                            );


                            const activeLink =
                                document.querySelector(
                                    `.nav a[href="#${entry.target.id}"]`
                                );


                            if (activeLink) {

                                activeLink.classList.add(
                                    "current"
                                );

                            }


                        }

                    }
                );

            },

            {
                threshold: 0.35
            }

        );


    sections.forEach(
        (section) => {

            menuObserver.observe(
                section
            );

        }
    );



    /* =====================================================
       11. HEADER AO ROLAR
    ====================================================== */

    const header =
        document.querySelector(".header");


    window.addEventListener(
        "scroll",
        () => {

            if (!header) {

                return;

            }


            if (
                window.scrollY > 80
            ) {

                header.classList.add(
                    "scrolled"
                );

            } else {

                header.classList.remove(
                    "scrolled"
                );

            }

        },

        {
            passive: true
        }

    );



    /* =====================================================
       12. PEQUENA ANIMAÇÃO INICIAL
    ====================================================== */

    setTimeout(() => {

        const hero =
            document.querySelector(
                ".hero .reveal"
            );


        if (hero) {

            hero.classList.add(
                "active"
            );

        }

    }, 300);

});
/* =========================================
   ELEMENTS
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const menuOverlay =
    document.getElementById("menuOverlay");


/* =========================================
   FULLSCREEN MENU
========================================= */

if (menuToggle && menuOverlay) {

    menuToggle.addEventListener(
        "click",
        () => {

            const menuIsOpen =
                menuOverlay.classList.toggle(
                    "open"
                );


            menuToggle.classList.toggle(
                "open"
            );


            menuToggle.setAttribute(
                "aria-expanded",
                menuIsOpen
            );


            if (menuIsOpen) {

                document.body.style.overflow =
                    "hidden";

            } else {

                document.body.style.overflow =
                    "";

            }

        }
    );


    /* =========================================
       CLOSE MENU WHEN LINK IS CLICKED
    ========================================= */

    const menuLinks =
        menuOverlay.querySelectorAll("a");


    menuLinks.forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                menuOverlay.classList.remove(
                    "open"
                );


                menuToggle.classList.remove(
                    "open"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                document.body.style.overflow =
                    "";

            }
        );

    });


    /* =========================================
       ESC KEY CLOSE
    ========================================= */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                menuOverlay.classList.contains(
                    "open"
                )
            ) {

                menuOverlay.classList.remove(
                    "open"
                );


                menuToggle.classList.remove(
                    "open"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                document.body.style.overflow =
                    "";

            }

        }
    );

}


/* =========================================
   READY
========================================= */

console.log(
    "Alice Malouhi portfolio loaded successfully."
);
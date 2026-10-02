const menuToggle =
    document.getElementById("menuToggle");

const menuOverlay =
    document.getElementById("menuOverlay");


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


            document.body.style.overflow =
                menuIsOpen
                    ? "hidden"
                    : "";

        }
    );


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

}
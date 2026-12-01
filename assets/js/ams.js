"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const buttons = Array.from(
        document.querySelectorAll(".ams-image-button")
    );

    const dialog = document.getElementById("ams-lightbox");
    const image = document.getElementById("ams-lightbox-image");
    const title = document.getElementById("ams-lightbox-title");
    const counter = document.getElementById("ams-image-counter");
    const close = document.getElementById("ams-close");
    const previous = document.getElementById("ams-previous");
    const next = document.getElementById("ams-next");

    if (!dialog || !buttons.length) return;

    let currentIndex = 0;
    let previousFocus = null;
    let previousOverflow = "";

    function renderImage(index) {

        currentIndex =
            (index + buttons.length) % buttons.length;

        const button = buttons[currentIndex];
        const source = button.querySelector("img");

        image.src = source.currentSrc || source.src;
        image.alt = source.alt;

        title.textContent =
            button.dataset.title || "Interface do sistema";

        counter.textContent =
            `${currentIndex + 1} / ${buttons.length}`;

    }

    function openGallery(index) {

        previousFocus = document.activeElement;

        renderImage(index);

        if (typeof dialog.showModal !== "function") {
            window.open(image.src, "_blank", "noopener");
            return;
        }

        previousOverflow = document.body.style.overflow;

        dialog.showModal();

        document.body.style.overflow = "hidden";

        close.focus();

    }

    buttons.forEach((button, index) => {

        button.addEventListener("click", () => {
            openGallery(index);
        });

    });

    close.addEventListener("click", () => {
        dialog.close();
    });

    previous.addEventListener("click", () => {
        renderImage(currentIndex - 1);
    });

    next.addEventListener("click", () => {
        renderImage(currentIndex + 1);
    });

    dialog.addEventListener("close", () => {

        document.body.style.overflow = previousOverflow;

        if (previousFocus) {
            previousFocus.focus();
        }

    });

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            const bounds = dialog.getBoundingClientRect();

            if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
            ) {
                dialog.close();
            }

        }

    });

    document.addEventListener("keydown", event => {

        if (!dialog.open) return;

        if (event.key === "ArrowRight") {
            event.preventDefault();
            renderImage(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            renderImage(currentIndex - 1);
        }

    });

});

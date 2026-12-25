
// ==========================================
// DESIGN PAGE - MOBILE NAVIGATION
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuBtn.textContent = isOpen ? "✕" : "☰";

            menuBtn.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuBtn.textContent = "☰";

                menuBtn.setAttribute("aria-expanded", "false");

            });

        });

    }


    // ==========================================
    // PROJECT DETAIL MODAL
    // ==========================================

    const projectCards = document.querySelectorAll(".design-card");

    const modal = document.getElementById("projectModal");

    const modalImage = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalCategory = document.getElementById("modalCategory");
    const modalDescription = document.getElementById("modalDescription");
    const modalTools = document.getElementById("modalTools");

    const closeBtn = document.getElementById("modalClose");
    const doneBtn = document.getElementById("modalDone");

    let previousFocus = null;


    // OPEN MODAL
    function openModal(card) {

        const image = card.querySelector("img");
        const title = card.querySelector("h3");
        const category = card.querySelector(".design-card-info p");

        if (!image || !title || !category || !modal) return;

        previousFocus = card;

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        modalTitle.textContent = title.textContent;

        modalCategory.textContent = category.textContent;

        modalDescription.textContent =
            card.dataset.description || "Project details coming soon.";

        modalTools.textContent =
            card.dataset.tools || "Design tools not specified.";

        modal.classList.add("active");

        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        closeBtn.focus();

    }


    // CLOSE MODAL
    function closeModal() {

        if (!modal) return;

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        if (previousFocus) {
            previousFocus.focus();
        }

    }


    // CLICK PROJECT
    projectCards.forEach(card => {

        card.addEventListener("click", function () {

            openModal(card);

        });

        // KEYBOARD ACCESS
        card.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openModal(card);

            }

        });

    });


    // CLOSE BUTTON
    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    if (doneBtn) {
        doneBtn.addEventListener("click", closeModal);
    }


    // CLICK OUTSIDE
    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {

                closeModal();

            }

        });

    }


    // ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("active")
        ) {

            closeModal();

        }

    });

});

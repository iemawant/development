
(function () {
    "use strict";

    const PER_PAGE = 6;
    let currentPage = 1;

    const container = document.getElementById("blog-list");
    const pagination = document.getElementById("blog-pagination");
    const prev = document.getElementById("btn-prev");
    const next = document.getElementById("btn-next");
    const info = document.getElementById("page-info");

    if (!container || !pagination || !prev || !next || !info) {
        console.error("Blog pagination: Required elements not found.");
        return;
    }

    const cards = Array.from(
        container.querySelectorAll(".blog-card")
    );

    const totalPages = Math.ceil(cards.length / PER_PAGE);

    function renderPage() {
        const start = (currentPage - 1) * PER_PAGE;
        const end = start + PER_PAGE;

        cards.forEach((card, index) => {
            card.hidden = !(index >= start && index < end);
        });

        info.textContent =
            `صفحه ${currentPage} از ${totalPages}`;

        prev.disabled = currentPage === 1;
        next.disabled = currentPage === totalPages;

        pagination.style.display =
            totalPages > 1 ? "flex" : "none";
    }

    prev.addEventListener("click", function () {
        if (currentPage > 1) {
            currentPage--;
            renderPage();
        }
    });

    next.addEventListener("click", function () {
        if (currentPage < totalPages) {
            currentPage++;
            renderPage();
        }
    });

    if (cards.length > 0) {
        renderPage();
    }
})();

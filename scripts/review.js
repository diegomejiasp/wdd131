document.addEventListener("DOMContentLoaded", () => {
    const reviewCountDisplay = document.getElementById("reviewCount");

    let reviewCount = Number(localStorage.getItem("wdd131_reviewCount")) || 0;

    reviewCount += 1;

    localStorage.setItem("wdd131_reviewCount", reviewCount);

    if (reviewCountDisplay) {
        reviewCountDisplay.textContent = reviewCount;
    }

    const currentYearSpan = document.getElementById("currentyear");
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    const lastModifiedP = document.getElementById("lastModified");
    if (lastModifiedP) {
        lastModifiedP.textContent = `Last Modification: ${document.lastModified}`;
    }
});
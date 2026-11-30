function updateFooterDates() {
    const yearSpan = document.querySelector("#currentyear");
    const lastModifiedPara = document.querySelector("#lastModified");

    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = `${currentYear}`;
    }

    if (lastModifiedPara) {
        lastModifiedPara.textContent = `Last Modified: ${document.lastModified}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    updateFooterDates();
});
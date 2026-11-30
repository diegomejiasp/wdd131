function loadInquiries() {
    try {
        const stored = JSON.parse(localStorage.getItem("urbanStyleInquiries"));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

function handleContactSubmit(event) {
    event.preventDefault();

    const nameInput = document.querySelector("#customer-name");
    const emailInput = document.querySelector("#customer-email");
    const topicInput = document.querySelector("#inquiry-topic");
    const messageInput = document.querySelector("#customer-message");
    const feedbackBox = document.querySelector("#contact-feedback");

    if (!nameInput || !emailInput || !topicInput || !messageInput || !feedbackBox) {
        return;
    }

    const inquiryRecord = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        topic: topicInput.value,
        message: messageInput.value.trim(),
        submittedAt: new Date().toISOString()
    };

    const savedInquiries = loadInquiries();
    savedInquiries.push(inquiryRecord);
    localStorage.setItem("urbanStyleInquiries", JSON.stringify(savedInquiries));

    feedbackBox.classList.remove("hidden");
    feedbackBox.textContent = `Thank you, ${inquiryRecord.name}! Your inquiry about "${inquiryRecord.topic}" has been recorded for ${inquiryRecord.email} in this demo.`;

    event.target.reset();
}

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", handleContactSubmit);
    }
});
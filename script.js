const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {
        const faqItem = question.parentElement;
        faqItem.classList.toggle("active");
    });
});
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const formMessage = document.getElementById("formMessage");

        if (name.trim() === "") {
            formMessage.textContent = "Please enter your name.";
        } else {
            formMessage.textContent = "Thank you! Your message has been received.";
            contactForm.reset();
        }
    });
}
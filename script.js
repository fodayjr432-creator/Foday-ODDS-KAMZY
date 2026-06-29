document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('input[name="name"]').value;
      const email = contactForm.querySelector('input[name="email"]').value;
      const message = contactForm.querySelector(
        'textarea[name="message"]',
      ).value;

      // Placeholder for Firebase integration
      console.log("Form submitted:", { name, email, message });
      alert("Thank you for your message! We will get back to you soon.");

      contactForm.reset();
    });
  }
});

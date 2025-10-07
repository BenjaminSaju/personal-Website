// Simple alert for Home button
function showWelcome() {
  alert("Welcome to my personal website!");
}

// Handle contact form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      alert(`Thank you ${name}! Your message has been received.`);
      form.reset();
    });
  }
});


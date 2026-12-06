const form = document.getElementById("contact-form");
const confirmation = document.getElementById("contact-confirmation");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const topic = document.getElementById("contact-topic").value;
    const message = document.getElementById("contact-message").value.trim();

    confirmation.textContent = `${name} — ${topic}\n${message}`;
    confirmation.textContent += "\n\nNo email was actually sent- I'm not gonna link that up for this assignment ngl";
});
// Wait for the form to be submitted
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop the form from reloading the page

  // Get the input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selectedEvent = document.getElementById("event").value;
  const message = document.getElementById("message");

  // Basic validation: check if all fields are filled
  if (!name || !email || !phone || !selectedEvent) {
    message.textContent = "Please fill in all fields.";
    message.className = "error";
    return;
  }

  // Success message
  message.textContent = `✅ Thank you, ${name}! You’ve successfully registered for the ${selectedEvent}.`;
  message.className = "success";

  // Reset form fields after submission
  document.getElementById("registrationForm").reset();
});

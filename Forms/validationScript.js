// JavaScript code for form validation
document.addEventListener("DOMContentLoaded", function() {

  // Prevent form from submitting
  const form = document.getElementById("myForm");
  const input = document.getElementById("inputField");

  // Create a message element to show feedback
  const message = document.createElement("p");
  form.appendChild(message);

  form.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the form from submitting automatically

    // Retrieve the input field value
    const value = input.value.trim();

    // Regular expression pattern for alphanumeric input
    const pattern = /^[a-zA-Z0-9]+$/;

    // Check if the input value matches the pattern
    if (pattern.test(value)) {
      // Valid input: display confirmation and submit the form
      message.textContent = "Input is valid! Form submitted successfully.";
      message.style.color = "green";

      // Simulate submission (WCET server doesn’t actually process forms)
      console.log("Form would submit here.");
    } else {
      // Invalid input: display error message
      message.textContent = "Please enter only letters and numbers.";
      message.style.color = "red";
    }
  });
});


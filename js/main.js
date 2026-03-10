// Declaring variables
const submitButton = document.getElementById("submit-button");
const fullName = document.getElementById("fullname");
const email = document.getElementById("email");
const message = document.getElementById("message");

// Regular expression for email validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(event) {
  event.preventDefault();

  // Empty buckets
  let data = {};
  let errors = {};

  // Full Name
  if (fullName.value.trim() !== "") {
    data.fullname = fullName.value.trim();
  } else {
    errors.fn = "Full name is missing";
  }

  // Email
  if (email.value.trim() !== "") {
    if (emailPattern.test(email.value.trim())) {
      data.email = email.value.trim();
    } else {
      errors.em = "Email is invalid";
    }
  } else {
    errors.em = "Email is missing";
  }

  // Message
  if (message.value.trim() !== "") {
    data.message = message.value.trim();
  } else {
    errors.msg = "Message name is missing";
  }

  // Feedback / Errors
  if (Object.keys(errors).length > 0) {
    console.log("ERRORS");
    console.log(errors);
  } else {
    console.log("COLLECTED DATA");
    console.log(data);

    // Clear the form only if properly filled out
    fullName.value = "";
    email.value = "";
    message.value = "";
  }
}

// Register event
submitButton.addEventListener("click", validateForm);
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();

  // Clear previous messages
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

  // Email validation
    if (email.value.trim() === "") {
    emailError.textContent = "Email is required";
    isValid = false;
    } else if (!validateEmail(email.value)) {
    emailError.textContent = "Enter a valid email";
    isValid = false;
    }

  // Password validation
    if (password.value.trim() === "") {
    passwordError.textContent = "Password is required";
    isValid = false;
    } else if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters";
    isValid = false;
    }

  // Success message
    if (isValid) {
    successMessage.textContent = "Login successful!";
    form.reset();
    }
});

// Email format checker
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
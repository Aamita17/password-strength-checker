
function checkPassword() {

    // Get the password entered by the user
    let password = document.getElementById("password").value;

    // Start the score from zero
    let score = 0;

    // Get the result and suggestion areas
    let result = document.getElementById("result");
    let suggestion = document.getElementById("suggestion");

    // Check if password is empty
    if (password.length === 0) {
        result.innerHTML = "Please enter a password!";
        suggestion.innerHTML = "";
        return;
    }

    // Check password length
    if (password.length >= 8) {
        score++;
    }

    // Check uppercase letters
    if (/[A-Z]/.test(password)) {
        score++;
    }

    // Check lowercase letters
    if (/[a-z]/.test(password)) {
        score++;
    }

    // Check numbers
    if (/[0-9]/.test(password)) {
        score++;
    }

    // Check special characters
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    // Display password strength
    if (score <= 2) {
        result.innerHTML = "Weak Password ❌";
        result.style.color = "red";
        suggestion.innerHTML = "Try adding uppercase letters, numbers and special characters.";
    }

    else if (score <= 4) {
        result.innerHTML = "Medium Password ⚠️";
        result.style.color = "orange";
        suggestion.innerHTML = "Add more variety and use at least 12 characters.";
    }

    else {
        result.innerHTML = "Strong Password ✅";
        result.style.color = "lightgreen";
        suggestion.innerHTML = "Good! Your password meets all five basic checks.";
    }

}

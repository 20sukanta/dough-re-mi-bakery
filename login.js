document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.getElementById('submit-btn');
    const authForm = document.getElementById('auth-form');

    function validateForm() {
        const isEmailFilled = emailInput.value.trim() !== '';
        const isPasswordFilled = passwordInput.value.trim() !== '';
        submitBtn.disabled = !(isEmailFilled && isPasswordFilled);
    }

    authForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent actual form submission

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Find the user with matching credentials
        const foundUser = users.find(user => user.email === email && user.password === password);

        if (foundUser) {
            // Save the logged-in user's details (as a stringified object)
            localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
            window.location.href = 'products.html'; // Redirect to products page
        } else {
            alert("Invalid email or password. Please try again.");
        }
    });

    [emailInput, passwordInput].forEach(input => input.addEventListener('input', validateForm));
});
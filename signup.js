document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (passwordInput.value !== confirmPasswordInput.value) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        // Get all users from localStorage, or initialize an empty array
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const email = document.getElementById('email').value;

        // Check if user already exists
        if (users.some(user => user.email === email)) {
            alert("An account with this email already exists. Please log in.");
            return;
        }

        // Create new user object
        const newUser = {
            name: document.getElementById('fullname').value,
            mobile: document.getElementById('mobile').value,
            email: email,
            address: document.getElementById('address').value,
            password: passwordInput.value // In a real app, this should be hashed!
        };

        // Add the new user to the array and save back to localStorage
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        alert("Sign up successful! You can now log in with your new account.");
        window.location.href = 'login.html';
    });
});
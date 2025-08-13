document.addEventListener('DOMContentLoaded', () => {
    const paymentForm = document.getElementById('payment-form');
    const payButton = document.querySelector('.btn-pay-now');
    const successModal = document.getElementById('success-modal');
    const paymentMethodRadios = document.querySelectorAll('input[name="payment-method"]');
    const cardDetailsContainer = document.getElementById('card-details');
    const upiDetailsContainer = document.getElementById('upi-details');
    const cardDetailInputs = cardDetailsContainer.querySelectorAll('input');
    const upiDetailInput = upiDetailsContainer.querySelector('input');
    const cartTotalDisplay = document.getElementById('cart-total-display');
    const grandTotalDisplay = document.getElementById('grand-total-display');
    const subscriptionCheckbox = document.getElementById('subscription-checkbox');

    const subscriptionPrice = 999.00;
    const cartTotal = parseFloat(localStorage.getItem('cartTotal')) || 0;

    function updateDisplay() {
        // Calculate grand total
        const isSubscribed = subscriptionCheckbox.checked;
        const grandTotal = cartTotal + (isSubscribed ? subscriptionPrice : 0);

        // Update text content
        cartTotalDisplay.textContent = cartTotal.toFixed(2);
        grandTotalDisplay.textContent = grandTotal.toFixed(2);

        // Update button text based on payment method and total
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
        if (selectedMethod === 'cod') {
            payButton.textContent = 'Place Order';
        } else {
            payButton.textContent = `Pay ₹${grandTotal.toFixed(2)}`;
        }
    }

    function updatePaymentMethod() {
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;

        cardDetailsContainer.style.display = selectedMethod === 'card' ? 'block' : 'none';
        upiDetailsContainer.style.display = selectedMethod === 'upi' ? 'block' : 'none';

        cardDetailInputs.forEach(input => input.disabled = (selectedMethod !== 'card'));
        upiDetailInput.disabled = (selectedMethod !== 'upi');
        
        updateDisplay();
    }

    paymentMethodRadios.forEach(radio => {
        radio.addEventListener('change', updatePaymentMethod);
    });

    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (paymentForm.checkValidity()) {
            if (successModal) {
                successModal.style.display = 'flex';
            }
            setTimeout(() => {
                window.location.href = 'products.html';
            }, 3000); // 3-second delay
        } else {
            paymentForm.reportValidity();
        }
    });

    subscriptionCheckbox.addEventListener('change', updateDisplay);

    // Initialize the form state and totals on page load
    updatePaymentMethod();
});
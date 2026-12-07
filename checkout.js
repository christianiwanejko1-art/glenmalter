document.addEventListener('DOMContentLoaded', () => {

    const checkoutForm = document.querySelector('#checkout-form');

    checkoutForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        const checkoutButton = document.querySelector('#checkout-button');

        // Retrieve cart from localStorage


        checkoutButton.disabled = true;

        try {

            const response = await fetch(
                'https://glenmalter-stripe.onrender.com/create-checkout-session',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        cart: JSON.parse(localStorage.getItem('cart')) || {}
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error);
            }

            // Redirect customer to Stripe
            window.location.href = data.url;

        } catch (error) {

            checkoutButton.disabled = false;

        }

    });
});
document.addEventListener('DOMContentLoaded', () => {

    const checkoutForm = document.querySelector('#checkout-form');

    checkoutForm.addEventListener('submit', async (e) => {

        e.preventDefault();

        console.log('Checkout form intercepted');

        const checkoutButton = document.querySelector('#checkout-button');

        // Retrieve cart from localStorage


        checkoutButton.disabled = true;

        try {

            const response = await fetch(
                'http://127.0.0.1:3000/create-checkout-session',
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

            console.error('Checkout error:', error);

            alert(error.message);

            checkoutButton.disabled = false;

        }

    });
});

require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);



async function getProducts() {

    const response = await fetch(
        "https://glenmalter-server.onrender.com/api/products"
    );

    const data = await response.json();

    console.log(data);
}

const stripePrices = {
    '1': 'price_1UjiIlEDqhovFEAXNBAcanvT',
    '2': 'price_1UjiJPEDqhovFEAXYznaBtxA',
    '3': 'price_1UjiJwEDqhovFEAXhGa6RImW'
};



// This is your test secret API key. Stripe automatically fills it in for code samples.
// Don't put any keys in code. See https://docs.stripe.com/keys-best-practices.
const stripe = require('stripe')('sk_test_51UjFzeEDqhovFEAX8VEhIAzRaJJLNwfjRnKb7Xi2GBJkADDVugqsxIxlzLKXGY4utlA0eeuddv42chbHhBl1XCmT00Hiz01AWI');
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors({
    origin: 'http://127.0.0.1:5500'
}));

app.use(express.json());
const YOUR_DOMAIN = 'http://127.0.0.1:5500/';



app.post('/create-checkout-session', async (req, res) => {
    const cart = req.body.cart;
    let lineItems = [];
    const items = (c) => {
        lineItems = [];
        const lines = Object.entries(c)
        lines.forEach((line) => {
            if (line[1] > 0){
                Object.entries(stripePrices).forEach((id)=> {
                    if (id[0] === line[0]){
                        lineItems.push({price: id[1], quantity: line[1]});
                    }
                })       
            }
        })

    }
    items(cart);
    const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    ui_mode: 'hosted_page',
    success_url: `${YOUR_DOMAIN}/success.html`,
    cancel_url: `http://127.0.0.1:5500/checkout.html`,

    line_items: lineItems,
    billing_address_collection: 'auto',
    allow_promotion_codes: false,
    submit_type: 'auto',
    integration_identifier: 'hosted_web_0001',
    origin_context: 'web',
    });

    res.json({
    url: session.url
});
})


app.listen(3000, () => console.log('Running on port 3000'));
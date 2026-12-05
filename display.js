window.addEventListener('load', function () {
    let whiskey;
    let glenmalter12;
    let glenmalter15;
    let glenmalter18;

    const summaryEstsimate = document.getElementById('summaryEstimate');
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);
    const formattedDate = deliveryDate.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    summaryEstsimate.textContent = `Estimated Delivery by ${formattedDate}`;


    const newTotal = (order) => { // order to contain whisky and quantity
        let total = 0;
        let items = [];
        if (order['Glenmalter12'] > 0) {
            items.push(['Glenmalter12', order['Glenmalter12'],glenmalter12.price_pence]);
        }
        if (order['Glenmalter15'] > 0) {
            items.push(['Glenmalter15', order['Glenmalter15'],glenmalter15.price_pence]);
        }
        if (order['Glenmalter18'] > 0) {
            items.push(['Glenmalter18', order['Glenmalter18'],glenmalter18.price_pence]);
        }
        for (let i=0; i < items.length; i++) {
            total += items[i][2] * items[i][1];
        }
        const totalUpdated = document.getElementById('summaryTotal');
        totalUpdated.textContent =  `£${(total / 100).toFixed(2)}`;
    }
    
    async function loadProducts() {
        try {
            const response = await fetch(
                "https://glenmalter-server.onrender.com/api/products"
            );

            whiskey = await response.json();
            glenmalter12 = whiskey.find((product) => product.id === '1');
            glenmalter15 = whiskey.find((product) => product.id === '2');
            glenmalter18 = whiskey.find((product) => product.id === '3');
            const cart = JSON.parse(localStorage.getItem('cart'));
            newTotal(cart);
    if (cart) {
        const leftProducts = document.getElementById('cartLeftProducts');
        const h1 = leftProducts.querySelector('h1');
        h1.remove();

        const cartLeftProductsNonempty = document.getElementById('cartLeftProducts');
        cartLeftProductsNonempty.setAttribute('id', 'cartLeftProductsNonempty');
        const cartLeft = document.getElementById('cartLeftProductsNonempty');
        if (cart['Glenmalter12']){
            const productDiv = document.createElement('div');
            productDiv.classList.add('cartProduct');
            productDiv.setAttribute('id', 'Glenmalter12');
            const productText = document.createElement('div');
            productText.classList.add('cartProductText');
            const productImg = document.createElement('img');
            productImg.src = glenmalter12.image_url;
            const name = document.createElement('h2');
            name.textContent = glenmalter12.name;
            const productDesc = document.createElement('p');
            productDesc.textContent = glenmalter12.description;
            const productPrice = document.createElement('h3');
            productPrice.textContent = `£${(glenmalter12.price_pence / 100).toFixed(2)}`;
            productDiv.appendChild(productImg);
            productText.append(name, productDesc, productPrice);
            productDiv.appendChild(productText);
            cartLeft.appendChild(productDiv);

            const productQuantity = document.createElement('div');
            productQuantity.classList.add('productQuantity');
            const productQuantityAmount = document.createElement('p');
            productQuantityAmount.textContent = `${cart['Glenmalter12']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['Glenmalter12'] += 1;
                productQuantityAmount.textContent = `${cart['Glenmalter12']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                let total = newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter12');
            productMinus.addEventListener('click', () => {
                if (cart['Glenmalter12'] > 0) {
                    cart['Glenmalter12'] -= 1;
                    productQuantityAmount.textContent = `${cart['Glenmalter12']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    let total = newTotal(cart);
                    if (cart['Glenmalter12'] === 0) {
                        cart['Glenmalter12'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });

            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
        }
        if (cart['Glenmalter15']){
            const productDiv = document.createElement('div');
            productDiv.classList.add('cartProduct');
            productDiv.setAttribute('id', 'Glenmalter15');
            const productText = document.createElement('div');
            productText.classList.add('cartProductText');
            const productImg = document.createElement('img');
            productImg.src = glenmalter15.image_url;
            const name = document.createElement('h2');
            name.textContent = glenmalter15.name;
            const productDesc = document.createElement('p');
            productDesc.textContent = glenmalter15.description;
            const productPrice = document.createElement('h3');
            productPrice.textContent = `£${(glenmalter15.price_pence / 100).toFixed(2)}`;
            productDiv.appendChild(productImg);
            productText.append(name, productDesc, productPrice);
            productDiv.appendChild(productText);
            cartLeft.appendChild(productDiv);   
    
            const productQuantity = document.createElement('div');
            productQuantity.classList.add('productQuantity');
            const productQuantityAmount = document.createElement('p');
            productQuantityAmount.textContent = `${cart['Glenmalter15']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['Glenmalter15'] += 1;
                productQuantityAmount.textContent = `${cart['Glenmalter15']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                let total = newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter15');
            productMinus.addEventListener('click', () => {
                if (cart['Glenmalter15'] > 0) {
                    cart['Glenmalter15'] -= 1;
                    productQuantityAmount.textContent = `${cart['Glenmalter15']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    let total = newTotal(cart);
                    if (cart['Glenmalter15'] === 0) {
                        cart['Glenmalter15'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });

            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
        }
        if (cart['Glenmalter18']){
            const productDiv = document.createElement('div');
            productDiv.classList.add('cartProduct');
            productDiv.setAttribute('id', 'Glenmalter18');
            const productText = document.createElement('div');
            productText.classList.add('cartProductText');
            const productImg = document.createElement('img');
            productImg.src = glenmalter18.image_url;
            const name = document.createElement('h2');
            name.textContent = glenmalter18.name;
            const productDesc = document.createElement('p');
            productDesc.textContent = glenmalter18.description;
            const productPrice = document.createElement('h3');
            productPrice.textContent = `£${glenmalter18.price_pence / 100}`;
            productDiv.appendChild(productImg);
            productText.append(name, productDesc, productPrice);
            productDiv.appendChild(productText);
            cartLeft.appendChild(productDiv);

            const productQuantity = document.createElement('div');
            productQuantity.classList.add('productQuantity');
            const productQuantityAmount = document.createElement('p');
            productQuantityAmount.textContent = `${cart['Glenmalter18']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['Glenmalter18'] += 1;
                productQuantityAmount.textContent = `${cart['Glenmalter18']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                let total = newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter18');
            productMinus.addEventListener('click', () => {
                if (cart['Glenmalter18'] > 0) {
                    cart['Glenmalter18'] -= 1;
                    productQuantityAmount.textContent = `${cart['Glenmalter18']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    let total = newTotal(cart);
                    if (cart['Glenmalter18'] === 0) {
                        cart['Glenmalter18'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });

            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
            
        }} 
    
    } catch (error) {
            console.error(error);
        }
    }
loadProducts();


});
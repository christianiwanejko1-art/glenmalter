window.addEventListener('load', function () {
    let whiskey;
    let glenmalter12;
    let glenmalter15;
    let glenmalter18;
    const products = ['Glenmalter12', 'Glenmalter15', 'Glenmalter18']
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
        if (order['1'] > 0) {
            items.push(['Glenmalter12', order['1'],glenmalter12.price_pence]);
        }
        if (order['2'] > 0) {
            items.push(['Glenmalter15', order['2'],glenmalter15.price_pence]);
        }
        if (order['3'] > 0) {
            items.push(['Glenmalter18', order['3'],glenmalter18.price_pence]);
        }
        for (let i=0; i < items.length; i++) {
            total += items[i][2] * items[i][1];
        }
        const totalUpdated = document.getElementById('summaryTotal');
        totalUpdated.textContent =  `£${(total / 100).toFixed(2)}`;
    }
    
    async function loadProducts() {
        try {
            const zero = Date.now()
            console.log(zero)
            const response = await fetch(
                "https://glenmalter-server.onrender.com/api/products"
            );
            const after_zero = Date.now()
            const delta = after_zero - zero
            console.log(delta)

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
        if (cart['1']){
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
            productQuantityAmount.textContent = `${cart['1']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['1'] += 1;
                productQuantityAmount.textContent = `${cart['1']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter12');
            productMinus.addEventListener('click', () => {
                if (cart['1'] > 0) {
                    cart['1'] -= 1;
                    productQuantityAmount.textContent = `${cart['1']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    newTotal(cart);
                    if (cart['1'] === 0) {
                        cart['1'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });
            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
        }
        if (cart['2']){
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
            productQuantityAmount.textContent = `${cart['2']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['2'] += 1;
                productQuantityAmount.textContent = `${cart['2']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter15');
            productMinus.addEventListener('click', () => {
                if (cart['2'] > 0) {
                    cart['2'] -= 1;
                    productQuantityAmount.textContent = `${cart['2']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    newTotal(cart);
                    if (cart['2'] === 0) {
                        cart['2'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });

            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
        }
        if (cart['3']){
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
            productQuantityAmount.textContent = `${cart['3']}`;
            const productAdd = document.createElement('button');
            productAdd.textContent = '+';
            const productMinus = document.createElement('button');
            productMinus.textContent = '-';
            productAdd.addEventListener('click', () => {
                cart['3'] += 1;
                productQuantityAmount.textContent = `${cart['3']}`;
                localStorage.setItem('cart', JSON.stringify(cart));
                newTotal(cart);
            });
            const productRemove = document.getElementById('Glenmalter18');
            productMinus.addEventListener('click', () => {
                if (cart['3'] > 0) {
                    cart['3'] -= 1;
                    productQuantityAmount.textContent = `${cart['3']}`;
                    localStorage.setItem('cart', JSON.stringify(cart));
                    newTotal(cart);
                    if (cart['3'] === 0) {
                        cart['3'] = 0;
                        productRemove.remove();
                        localStorage.setItem('cart', JSON.stringify(cart));
                }
                }
            });

            productQuantity.append(productMinus, productQuantityAmount, productAdd);
            productRemove.append(productQuantity);
            
        }
        
    } 
    const product = document.querySelectorAll('.cartProduct');
    product.forEach((prod) => {
        const hr = document.createElement('hr');
        const delDiv = document.createElement('div'); // remove/delete button
        delDiv.classList.add('delete');
        const delBtn = document.createElement('button');
        delBtn.textContent = 'X';
        delBtn.addEventListener('click', () => {
            let cart = JSON.parse(localStorage.getItem('cart'));
            let id = prod.id;
            if (id === 'Glenmalter12') {
                cart['1'] = 0;
            } else if (id === 'Glenmalter15') {
                cart['2'] = 0;
            } else if (id === 'Glenmalter18') {
                cart['3'] = 0;
            }
            localStorage.setItem('cart', JSON.stringify(cart))
            newTotal(cart);
            prod.remove();
        })
        delDiv.append(delBtn);
        prod.append(hr, delDiv);
    })
    } catch (error) {
            console.error(error);
        }
    }
loadProducts();

});


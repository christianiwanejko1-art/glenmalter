window.addEventListener('load', function () {
    let whiskey;
    let glenmalter12;
    let glenmalter15;
    let glenmalter18;

    async function loadProducts() {
        try {
            const response = await fetch(
                "https://glenmalter-server.onrender.com/api/products"
            );

            whiskey = await response.json();
            console.log(whiskey);
            glenmalter12 = whiskey.find((product) => product.id === '1');
            glenmalter15 = whiskey.find((product) => product.id === '2');
            glenmalter18 = whiskey.find((product) => product.id === '3');
            console.log(glenmalter12);
            const cart = JSON.parse(localStorage.getItem('cart'));
    if (cart) {
        console.log(cart);
        const leftProducts = document.getElementById('cartLeftProducts');
        const h1 = leftProducts.querySelector('h1');
        h1.remove();
        const cartLeftProductsNonempty = document.getElementById('cartLeftProducts');
        cartLeftProductsNonempty.setAttribute('id', 'cartLeftProductsNonempty');
        const cartLeft = document.getElementById('cartLeft');
        if (cart['Glenmalter12']){
            const productDiv = document.createElement('div');
            const productImg = document.createElement('img');
            console.log(glenmalter12.image_url);
            productImg.src = glenmalter12.image_url;
            const name = document.createElement('h2');
            name.textContent = glenmalter12.name;
            const productDesc = document.createElement('p');
            productDesc.textContent = glenmalter12.description;
            const productPrice = document.createElement('h3');
            productPrice.textContent = `£${glenmalter12.price}`;
            productDiv.appendChild(productImg);
            productDiv.appendChild(name);
            productDiv.appendChild(productDesc);
            productDiv.appendChild(productPrice);
            cartLeft.appendChild(productDiv);
        }
    }
        } catch (error) {
            console.error(error);
        }
    }

    loadProducts();


});
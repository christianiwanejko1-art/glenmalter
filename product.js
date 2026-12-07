window.addEventListener('load', function () {
    function convert(whisky) {
        if (whisky === 'Glenmalter12') {
            return 1;            
        } else if (whisky === 'Glenmalter15') {
            return 2;
        } else if (whisky === 'Glenmalter18') {
            return 3;
        }
    }
    const params = new URLSearchParams(window.location.search);
    const product = params.get("id");
    let productId;
    if (product === 'Glenmalter12') {
        productId = '1';
    } else if (product === 'Glenmalter15') {
        productId = '2';
    } else if (product === 'Glenmalter18') {
        productId = '3';
    };
    if (productId === '1') {
        const productImg = document.getElementById('viewContentImg').querySelector('img');
        productImg.src = 'assets/ShopBottle1.jpeg';
        const productDiv = document.getElementById('viewRightTop');
        const productH1 = productDiv.querySelector('h2');
        productH1.innerHTML = 'Glenmalter 12 Year Old';
        const productPrice = document.getElementById('viewPrice');
        productPrice.innerHTML = '£34.99';
    } else if (productId === '2') {
        const productImg = document.getElementById('viewContentImg').querySelector('img');
        productImg.src = 'assets/ShopBottle2.jpeg';
        const productDiv = document.getElementById('viewRightTop');
        const productH1 = productDiv.querySelector('h2');
        productH1.innerHTML = 'Glenmalter 15 Year Old';
        const productPrice = document.getElementById('viewPrice');
        productPrice.innerHTML = '£54.99';
    } else if (productId === '3') {
        const productImg = document.getElementById('viewContentImg').querySelector('img');
        productImg.src = 'assets/ShopBottle3.jpeg';
        const productDiv = document.getElementById('viewRightTop');
        const productH1 = productDiv.querySelector('h2');
        productH1.innerHTML = 'Glenmalter 18 Year Old';
        const productPrice = document.getElementById('viewPrice');
        productPrice.innerHTML = '£84.99';
    }
    const btn = document.querySelector('button');
    btn.addEventListener('click', () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || {};
        if (cart[convert(product)]) {
            cart[convert(product)]++;
        } else {
            cart[convert(product)] = 1;
        }
        localStorage.setItem("cart", JSON.stringify(cart));
    })
    
})
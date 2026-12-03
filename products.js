window.addEventListener('load', function () {
    let cart = JSON.parse(localStorage.getItem('cart'));

    if (!cart) {
        cart = {
            Glenmalter12: 0,
            Glenmalter15: 0,
            Glenmalter18: 0
        };

        localStorage.setItem('cart', JSON.stringify(cart));
    }    const products = ['Glenmalter12', 'Glenmalter15', 'Glenmalter18']
    for (let i=0; i < products.length; i++) {
        const product = document.getElementsByClassName(products[i]);
        product[0].addEventListener('click', () => {
            window.location.href = `view.html?id=${product[0].className}`;
        })
    }
    const product1 = document.getElementById('product1');
    const btn1 = product1.querySelector('button');
    btn1.addEventListener('click', () => {
        cart['Glenmalter12']++
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(cart);
    })
    const product2 = document.getElementById('product2');
    const btn2 = product2.querySelector('button');
        btn2.addEventListener('click', () => {
        cart['Glenmalter15']++
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(cart);
    })
    const product3 = document.getElementById('product3');
    const btn3 = product3.querySelector('button');
        btn3.addEventListener('click', () => {
            cart['Glenmalter18']++
            localStorage.setItem('cart', JSON.stringify(cart));
            console.log(cart);
        })

    
})
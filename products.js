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
    const product1 = document.getElementById('Glenmalter12');
    const btn1 = product1.querySelector('button');
    btn1.addEventListener('click', () => {
        cart['Glenmalter12']++
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(cart);
    })
    const product2 = document.getElementById('Glenmalter15');
    const btn2 = product2.querySelector('button');
        btn2.addEventListener('click', () => {
        cart['Glenmalter15']++
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log(cart);
    })
    const product3 = document.getElementById('Glenmalter18');
    const btn3 = product3.querySelector('.addBtn');
        btn3.addEventListener('click', () => {
            cart['Glenmalter18']++
            localStorage.setItem('cart', JSON.stringify(cart));
            console.log(cart);
        })
    const btns = document.querySelectorAll('.product');
    for (let i=0; i < btns.length; i++) {
        const btn = btns[i].querySelector('.cartBtn');
        btn.addEventListener('click', () => {
            btn.style.backgroundColor = '#ffffff';
            btn.style.color = 'black';
            btn.textContent = 'Added to cart';
        })
    }
    const btnAddMinus = document.querySelectorAll('.btnAddMinus');
    btnAddMinus.forEach(btn => {
        const whisky = btn.parentElement.parentElement.id
        const add = btn.querySelector('.btnAdd');
        const minus = btn.querySelector('.btnMinus');
        const btnTotal = btn.parentElement.querySelector('p');
        btnTotal.textContent = cart[whisky];
        add.addEventListener('click', () => {
            console.log('clicked');
            
        })
    })

    
})
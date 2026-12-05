window.addEventListener('load', function () {
    let cart = JSON.parse(localStorage.getItem('cart'));
    const products = ['Glenmalter12', 'Glenmalter15', 'Glenmalter18']
    if (!cart) {
        cart = {
            Glenmalter12: 0,
            Glenmalter15: 0,
            Glenmalter18: 0
        };

        localStorage.setItem('cart', JSON.stringify(cart));
    }    
    const updateTotal = (whisky) => {
        const whiskyName = document.getElementById(whisky);
        const btnAddMinus = whiskyName.querySelector('.btnAddMinus');
        const p = btnAddMinus.querySelector('p');
        const whiskyTotal = cart[whisky];
        p.textContent = whiskyTotal;
    }
    for (let i=0; i < products.length; i++) {
        const product = document.getElementsByClassName(products[i]);
        product[0].addEventListener('click', () => {
            window.location.href = `view.html?id=${product[0].className}`;
        })
    }
    const product1 = document.getElementById('Glenmalter12');
    const btn1 = product1.querySelector('.cartBtn');
    btn1.addEventListener('click', () => {
        cart['Glenmalter12']++
        localStorage.setItem('cart', JSON.stringify(cart));
        updateTotal('Glenmalter12');
    })
    const product2 = document.getElementById('Glenmalter15');
    const btn2 = product2.querySelector('.cartBtn');
        btn2.addEventListener('click', () => {
        cart['Glenmalter15']++
        localStorage.setItem('cart', JSON.stringify(cart));
        updateTotal('Glenmalter15');
    })
    const product3 = document.getElementById('Glenmalter18');
    const btn3 = product3.querySelector('.cartBtn');
        btn3.addEventListener('click', () => {
            cart['Glenmalter18']++
            localStorage.setItem('cart', JSON.stringify(cart));
            updateTotal('Glenmalter18');
        })
    const btns = document.querySelectorAll('.product');
    // for (let i=0; i < btns.length; i++) {
    //     const btn = btns[i].querySelector('.cartBtn');
    //     btn.addEventListener('click', () => {
    //         btn.style.backgroundColor = '#ffffff';
    //         btn.style.color = 'black';
    //         btn.textContent = 'Added to cart';
    //     })
    // }


    for (let i=0; i < products.length; i++) {
        updateTotal(products[i]);
    }

    const btnAddMinus = document.querySelectorAll('.btnAddMinus');
    btnAddMinus.forEach(btn => {
        const whisky = btn.parentElement.parentElement.id
        const add = btn.querySelector('.btnAdd');
        const minus = btn.querySelector('.btnMinus');
        const btnTotal = btn.parentElement.querySelector('p');
        btnTotal.textContent = cart[whisky];
        add.addEventListener('click', () => {
            cart[whisky]++;
            localStorage.setItem("cart", JSON.stringify(cart));            
            updateTotal(whisky);
        })
        minus.addEventListener('click', () => {
            if (cart[whisky] > 0){
                cart[whisky]--;
                localStorage.setItem("cart",JSON.stringify(cart));
                updateTotal(whisky);
            }
        })
    })


    
})
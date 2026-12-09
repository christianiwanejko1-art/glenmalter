// window.addEventListener('load', function () {
    // let cart = JSON.parse(localStorage.getItem('cart'));
    // const products = ['1', '2', '3']
    // const productNames = ['Glenmalter12','Glenmalter15','Glenmalter18']
    async function loadData() {
        const response = await fetch(
            "https://glenmalter-server.onrender.com/api/products"
        );
        const data = await response.json()
        console.log(data);
    }
    loadData();

    
    // function convert(whisky) {
    //     if (whisky === 'Glenmalter12') {
    //         return 1;            
    //     } else if (whisky === 'Glenmalter15') {
    //         return 2;
    //     } else if (whisky === 'Glenmalter18') {
    //         return 3;
    //     }
    // }

    // if (!cart) {
    //     cart = {
    //         1: 0,
    //         2: 0,
    //         3: 0
    //     };

    //     localStorage.setItem('cart', JSON.stringify(cart));
    // }    
    // for (let i=0; i < productNames; i++) {
    //     const whisky = document.getElementById(productNames[i]);
    //     const btnAddMinus = whisky.querySelector('.btnAddMinus');
    //     const p = btnAddMinus.querySelector('p');
    //     p.textContent = cart[products[i]];
    // }
    // const updateTotal = (whisky) => {
    //     const whiskyName = document.getElementById(whisky);
    //     const btnAddMinus = whiskyName.querySelector('.btnAddMinus');
    //     const p = btnAddMinus.querySelector('p');
    //     num = convert(whisky);
    //     const whiskyTotal = cart[num];
    //     p.textContent = whiskyTotal;
    // }
    // for (let i=0; i < productNames.length; i++) {
    //     const product = document.getElementsByClassName(productNames[i]);
    //     product[0].addEventListener('click', () => {
    //         window.location.href = `view.html?id=${product[0].className}`;
    //     })
    //     updateTotal(productNames[i]);
    // }
    // const product1 = document.getElementById('Glenmalter12');
    // const btn1 = product1.querySelector('.cartBtn');
    // btn1.addEventListener('click', () => {
    //     cart[1]++
    //     localStorage.setItem('cart', JSON.stringify(cart));
    //     updateTotal('Glenmalter12');
    // })
    // const product2 = document.getElementById('Glenmalter15');
    // const btn2 = product2.querySelector('.cartBtn');
    //     btn2.addEventListener('click', () => {
    //     cart[2]++
    //     localStorage.setItem('cart', JSON.stringify(cart));
    //     updateTotal('Glenmalter15');
    // })
    // const product3 = document.getElementById('Glenmalter18');
    // const btn3 = product3.querySelector('.cartBtn');
    //     btn3.addEventListener('click', () => {
    //         cart[3]++;
    //         localStorage.setItem('cart', JSON.stringify(cart));
    //         updateTotal('Glenmalter18');
    //     })
    // const btns = document.querySelectorAll('.product');


    // for (let i=0; i < productNames.length; i++) {
    //     updateTotal(productNames[i]);
    // }

    // const btnAddMinus = document.querySelectorAll('.btnAddMinus');
    // btnAddMinus.forEach(btn => {
    //     const whisky = btn.parentElement.parentElement.id
    //     const id = convert(whisky);
    //     const add = btn.querySelector('.btnAdd');
    //     const minus = btn.querySelector('.btnMinus');
    //     const btnTotal = btn.parentElement.querySelector('p');
    //     btnTotal.textContent = cart[id];
    //     add.addEventListener('click', () => {
    //         cart[id]++;
    //         localStorage.setItem("cart", JSON.stringify(cart));            
    //         updateTotal(whisky);
    //     })
    //     minus.addEventListener('click', () => {
    //         if (cart[id] > 0){
    //             cart[id]--;
    //             localStorage.setItem("cart",JSON.stringify(cart));
    //             updateTotal(whisky);
    //         }
    //     })
    // })


    
// })
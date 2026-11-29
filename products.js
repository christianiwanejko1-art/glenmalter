window.addEventListener('load', function () {
    const products = ['Glenmalter12', 'Glenmalter15', 'Glenmalter18']
    for (let i=0; i < products.length; i++) {
        const product = document.getElementsByClassName(products[i]);
        product[0].addEventListener('click', () => {
            window.location.href = `view.html?id=${product[0].className}`;
        })

    }
})
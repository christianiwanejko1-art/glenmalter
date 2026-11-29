window.addEventListener('load', function () {
    console.log('hello world!'); 
    const products = ['Glenmalter12', 'Glenmalter15', 'Glenmalter18']
    for (let i=0; i < products.length; i++) {
        const product = document.getElementsByClassName(products[i]);
        product[0].addEventListener('click', () => {
            console.log('clicked');
        })

    }
})
import { fetchGet, fetchGetById, fetchPost } from '../../services/fetch.js'

const product_zone = document.querySelector('.product-zone');
let products_ordered = JSON.parse(sessionStorage.getItem('products')) || [];

if (products_ordered.length > 0) {
    showProductsAdded();
}

async function renderProducts() {
    fetchGet('products')
        .then(result => {

            result.map(product => {
                let div = document.createElement('div');
                div.classList.add("card", "col-lg-3", "col-md-5", "col-sm-10", "border-0", "shadow-sm", 'g-0')

                div.innerHTML = `
                    <div class="card-img h-75">
                        <img class="img-fluid rounded-top"
                        src="${product.img}"
                        alt="${product.name}">
                    </div>
                    <div class="card-body">
                        <h4 class="fw-bold text-sm-center">${product.name}r <span class="text-success">$${product.price}</span></h4>
                        <p>${product.description}</p>

                        <div>
                            <button class="btn form-control btn-light add-order"><i class="bi bi-cart-plus"></i> Add to order</button>
                        </div>
                    </div>
            
                `;
                div.querySelector('.add-order')
                    .addEventListener('click', () => addProduct(product.id))

                product_zone.appendChild(div);
            });
        })
        .catch(e => console.log('Products: ', e))
}

async function addProduct(id) {
    fetchGetById(id, 'products')
        .then(result => {
            products_ordered.push(result);
            sessionStorage.setItem('products', JSON.stringify(products_ordered));

            const orders_added_zone = document.querySelector('.orders-added');

            orders_added_zone.innerHTML = ''

            showProductsAdded();
        })
        .catch(e => console.log('Products_add_product: ', e));
}

async function showProductsAdded() {
    const orders_added_zone = document.querySelector('.orders-added');
    const total = document.querySelector('.total');

    let divf = document.createElement('div');
    divf.classList.add("d-flex", "flex-column", "justify-content-between")

    orders_added_zone.innerHTML = '';
    total.innerHTML = '';

    products_ordered.forEach((product, index) => {
        let div = document.createElement('div');
        div.classList.add("d-flex", "flex-column")



        div.innerHTML = `
                <div class="d-flex flex-column">
                                            <div class="card-body">
                                                <div class="card d-flex flex-row border-0 my-1">
                                                    <img class="img-fluid w-25 rounded-2 mx-1"
                                                        src="${product.img}"
                                                        alt="">
                                                    <div>
                                                        <h6>${product.name}}</h6>
                                                        <div class="d-flex justify-content-center align-content-center">
                                                            <button
                                                                class="border-0 bg-white text-danger remove-product">Remove</button>
                                                        </div>
                                                    </div>
                                                    <div class="d-flex justify-content-center align-items-center">
                                                        <h6>$6.99</h6>
                                                    </div>
            
                                                </div>
                                            </div>
                                        </div>
            `;
        div.querySelector('.remove-product')
            .addEventListener('click', () => removeProduct_ordered(index))

        orders_added_zone.appendChild(div);
    });

    let subtotal = 0;
    let fullTotal = 0;

    products_ordered.forEach((product, index) => {
        subtotal += product.price;
    });
    fullTotal = subtotal + (subtotal * 0.08);

    divf.innerHTML = `
            <div class="d-flex justify-content-between">
                <h6 class="text-secondary">subtotal</h6>
                <span>$${Number(subtotal.toFixed(2))}</span>
            </div>
            <div class="d-flex justify-content-between border-bottom">
                <h6 class="text-secondary">Tax (8%)</h6>
                <span>${Number((subtotal * 0.08).toFixed(2))}</span>
            </div>
            <div class="d-flex justify-content-between mt-3">
                <h6 class="text-black fw-bold">TOTAL</h6>
                <span>$${Number(fullTotal.toFixed(2))}</span>
        `;
    total.appendChild(divf);
}

async function removeProduct_ordered(index) {
    console.log(index)
    products_ordered.splice(index, 1);
    sessionStorage.setItem('products', JSON.stringify(products_ordered));
    showProductsAdded();
}

document.querySelector('.clear-all').addEventListener('click', () => {
    products_ordered.splice(0, products_ordered.length);
    sessionStorage.setItem('products', JSON.stringify(products_ordered));
    showProductsAdded();
});


document.querySelector('.confirm-order').addEventListener('click', async () => {
    fetchGet('dashboard')
        .then(async dashboard => {
            products_ordered = JSON.parse(sessionStorage.getItem('products'));

            dashboard.sales = JSON.stringify(products_ordered.length);


            console.log(dashboard);
            await fetchPost('dashboard', dashboard)
            .then(result => console.log(result));
        })
        .catch(e => console.log('dashboard:', e))

})



renderProducts()
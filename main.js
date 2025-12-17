var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closebutton=document.querySelector('.close-button');
const cardlist = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const burger = document.querySelector('.burger');
const mobileMenu = document.querySelector('.mobile-menu');
const bars = document.querySelector('.fa-bars');


cartIcon.addEventListener('click', ()=> cartTab.classList.add('cart-tab-active'));
closebutton.addEventListener('click', ()=> cartTab.classList.remove('cart-tab-active'));
burger.addEventListener('click', () =>mobileMenu.classList.toggle('mobile-menu-active'));
burger.addEventListener('click', () =>bars.classList.toggle('fa-xmark'));
let productList=[];
let cartproduct=[];

const updateTotal = () =>{
    let totalprice = 0; 
    totalquantity = 0;

    document.querySelectorAll('.item').forEach(item =>{


        const quantity = parseInt(item.querySelector('.quantity-value').textContent);
        const price = parseFloat(item.querySelector('.item-total').textContent.replace('₹',''));

        totalprice += price;
        totalquantity += quantity
    });
    cartTotal.textContent = `₹${totalprice.toFixed(2)}`;
    cartValue.textContent = totalquantity
}

// create a function showcard

const showcard = () =>{
    productList.forEach(product =>{
        const ordercard = document.createElement('div');
        ordercard.classList.add('order-card');

        ordercard.innerHTML = `
        <div class="card-image">
            <img src="${product.image}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.price}</h4>
        <a href="#" class="button card-button">Add to Cart</a>
        `;

        cardlist.appendChild(ordercard);
        // updateTotal();


        const cardButton = ordercard.querySelector('.card-button');
        //   e is event passes to stop the page to reload
        cardButton.addEventListener('click', (e)=>{   
                e.preventDefault();
                addToCart(product);
        })
    });

}

// add to cart function

const addToCart = (product) =>{


    const exsistingProduct = cartproduct.find(item =>item.id === product.id);
    if(exsistingProduct){
        alert('Item Exist!');
        return;
    }

    cartproduct.push(product);

    let quantity = 1;
    let price = product.price.replace('₹','')


    const cartItem = document.createElement('div');
    cartItem.classList.add('item');

    cartItem.innerHTML = `
        <div class="item-image">
            <img src="${product.image}">
        </div>
        <div class="detail">
            <h4>${product.name}</h4>
            <h4 class="item-total">${product.price}</h4>
        </div>
        <div class="flex">
            <a href="#" class="quantity-button minus">
                <i class="fa-solid fa-minus"></i>
            </a>
            <h4 class="quantity-value">${quantity}</h4>
            <a href="#" class="quantity-button plus">
                <i class="fa-solid fa-plus"></i>
            </a>
        </div>
    `;

    cartList.appendChild(cartItem);
    updateTotal();

    const plusButton = cartItem.querySelector('.plus');
    const quantityValue = cartItem.querySelector('.quantity-value');
    const itemTotal = cartItem.querySelector('.item-total');
    const minusButton = cartItem.querySelector('.minus');

    plusButton.addEventListener('click', (e)=>{
        e.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `₹${price * quantity}`;
        updateTotal();
    });
    minusButton.addEventListener('click', (e)=>{
        e.preventDefault();

    if (quantity > 1){
        quantity--;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `₹${price * quantity}`;
        updateTotal();
    }
    else{
        cartItem.remove();
        cartproduct = cartproduct.filter(item => item.id !== product.id);
        updateTotal();
    }
    })

}

const initApp=() =>{

    fetch('product.json').then
    (response => response.json()).then
    (data =>{

        productList=data;
        showcard();
    })
}
initApp();
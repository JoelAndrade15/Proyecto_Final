const boton = document.querySelector('#boton');
const menu = document.querySelector('#menu');

boton.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    // Attach event listeners to all buy buttons
    const buyButtons = document.querySelectorAll('.btnComprar');
    buyButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const product = event.target.getAttribute('data-product');
            const price = parseFloat(event.target.getAttribute('data-price'));
            const image = event.target.getAttribute('data-image'); // Obtener la URL de la imagen
            if (product && !isNaN(price) && image) {
                addToCart(product, price, image);
            } else {
                console.error('Product, price, or image is missing or invalid:', { product, price, image });
            }
        });
    });

    updateCart();
});

function addToCart(product, price, image) {
    const item = cart.find(i => i.product === product);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ product, price, image, quantity: 1 });
    }
    updateCart();
    saveCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const li = document.createElement('div');
            li.className = 'productoCartas p-4 flex justify-between items-center w-full md:w-3/4 lg:w-1/2';
            li.innerHTML = `
                <div class="flex items-center">
                    <img src="${item.image}" alt="${item.product}" class="w-16 h-16 mr-4" />
                    <div>
                        <h3 class="tituloOrdenador">${item.product}</h3>
                        <p class="descripcionRapida">Cantidad: ${item.quantity}</p>
                        <p class="precio">$${item.price.toFixed(2)}</p>
                    </div>
                </div>
                <button class="btnComprar bg-red-500 hover:bg-red-700" onclick="removeFromCart('${item.product}')">Eliminar</button>
            `;
            cartItems.appendChild(li);
            total += item.price * item.quantity;
        });
        cartTotal.innerText = total.toFixed(2);
    }

    if (cartCount) {
        cartCount.innerText = cart.length;
        cartCount.classList.remove('hidden');
    }
}

function removeFromCart(product) {
    cart = cart.filter(item => item.product !== product);
    updateCart();
    saveCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function checkout() {
    alert('Compra finalizada');
    cart = [];
    updateCart();
    saveCart();
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', updateCart);
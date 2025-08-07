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
            if (product && !isNaN(price)) {
                showNotification('Se ha agregado el producto al carrito');
                addToCart(product, price);
            } else {
                console.error('Product or price is missing or invalid:', { product, price });
            }
        });
    });

    updateCart();
});

function addToCart(product, price) {
    const item = cart.find(i => i.product === product);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ product, price, quantity: 1 });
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
                <div>
                    <h3 class="tituloOrdenador">${item.product}</h3>
                    <p class="descripcionRapida">Cantidad: ${item.quantity}</p>
                    <p class="precio">$${item.price.toFixed(2)}</p>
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
    if (cart.length === 0) {
        showNotification('El carrito se encuentra vacío', 'error');
        return;
    }else{
        showNotification('Compra finalizada');
        cart = [];
        updateCart();
        saveCart();
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', updateCart);

// Función para mostrar la notificación
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type === 'error' ? 'error' : ''}`;
    notification.innerText = message;
    document.body.appendChild(notification);

    // Mostrar la notificación
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Ocultar la notificación después de 7 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 7000);
}
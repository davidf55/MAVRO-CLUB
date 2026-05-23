const products = {
    tshirts: [
        { id: 1, name: 'Home Kit:', price: 1200, img: '../assets/images/products/tshirt-01.jpg' },
        { id: 2, name: 'Away Kit', price: 1100, img: '../assets/images/products/tshirt-02.jpg' },
        { id: 3, name: 'Third Kit:', price: 450, img: 'WhatsApp Image 2024-12-27 at 03.44.39_4237d596.jpg' },
        { id: 4, name: 'Fourth Kit:', price: 350, img: 'WhatsApp Image 2024-12-27 at 03.41.17_1d279071.jpg' },
        { id: 5, name: 'Fifth Kit:', price: 150, img: 'WhatsApp Image 2024-12-27 at 18.28.04_5214b3d9.jpg' }
    ],
    tickets: [
        { id: 1, name: 'Match Ticket ', price: 150, img: 'WhatsApp Image 2024-12-27 at 18.00.56_ec103c53.jpg' },
        { id: 2, name: 'VIP Ticket #1', price: 300, img: '../assets/images/products/ticket-holo.png' },
        { id: 3, name: 'VIP Ticket #2', price: 1100, img: 'WhatsApp Image 2024-12-27 at 03.45.04_34ea5fec.jpg' }
    ],
    prints: [
        { id: 1, name: 'Mavro Poster #1', price: 449, img: 'WhatsApp Image 2024-12-27 at 17.05.52_833ec794.jpg' },
        { id: 2, name: 'Mavro Poster #2', price: 349, img: 'WhatsApp Image 2024-12-27 at 16.55.50_dcd8cc02.jpg' },
        { id: 3, name: 'Boys Team Cap  #3', price: 390, img: 'WhatsApp Image 2024-12-27 at 18.28.34_fd5d8c7d.jpg' },
        { id: 4, name: 'Girls Team Cap  #3', price: 390, img: 'WhatsApp Image 2024-12-27 at 18.28.34_0216df28.jpg' }
    ]
};

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to render products to the page
function renderProducts() {
    const tshirtContainer = document.getElementById('tshirt-items');
    const ticketContainer = document.getElementById('ticket-items');
    const printContainer = document.getElementById('print-items');

    // Render T-Shirts
    products.tshirts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('item');
        productElement.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="info">
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <button onclick="addToCart('tshirts', ${product.id})">Add to Cart</button>
            </div>
        `;
        tshirtContainer.appendChild(productElement);
    });

    // Render Tickets
    products.tickets.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('item');
        productElement.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="info">
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <button onclick="addToCart('tickets', ${product.id})">Add to Cart</button>
            </div>
        `;
        ticketContainer.appendChild(productElement);
    });

    // Render Printed Materials
    products.prints.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('item');
        productElement.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="info">
                <h3>${product.name}</h3>
                <p>Price: $${product.price}</p>
                <button onclick="addToCart('prints', ${product.id})">Add to Cart</button>
            </div>
        `;
        printContainer.appendChild(productElement);
    });
}

// Function to add predefined product to the cart
function addToCart(category, productId) {
    const product = products[category].find(item => item.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === product.id && item.name === product.name);
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCart();
    }
}

// Function to remove an item from the cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Function to update the cart and total price
function updateCart() {
    const cartContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    // Clear current cart items
    cartContainer.innerHTML = '';

    // Add cart items to the DOM
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item', 'mb-2');
        let itemDetails = `
            <p>
                ${item.name} - $${item.price.toFixed(2)} (x${item.quantity || 1})
                ${item.material ? `<br><small>Material: ${item.material}, Size: ${item.size}, Text: ${item.text}, Number: ${item.number}</small>` : ''}
                <button class="text-red-600 ml-2" onclick="removeFromCart(${index})">Remove</button>
            </p>
        `;
        cartItem.innerHTML = itemDetails;
        cartContainer.appendChild(cartItem);
    });

    // Update total price
    const totalPrice = cart.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
    totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Function to handle Confirm Purchase button
function confirmPurchase() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    localStorage.setItem('cart', JSON.stringify(cart)); // Ensure cart is saved
    window.location.href = 'electronicpayment.html';
}

// Function to handle Cancel Purchase button
function cancelPurchase() {
    alert('Purchase cancelled. Returning to store.');
    window.location.href = 'index.html'; // Replace with your store's main page
}

// Function to clear the cart
function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Function to initialize the page
function initializePage() {
    renderProducts();
    updateCart();
}

// Theme Toggle Functionality
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggleBtn.querySelector('i');

// Check saved theme in localStorage
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

// Toggle theme on button click
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'light');
    }
});

// Activate Scroll Animations
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section, .complaint-section");
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
            section.style.transition = "all 0.5s ease";
        }
    });
});

// Reset Animation Effect on Page Load
document.querySelectorAll("section, .complaint-section").forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
});

// Run Initialize Function After DOM is Loaded
document.addEventListener("DOMContentLoaded", initializePage);
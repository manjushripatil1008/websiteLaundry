function scrollToServices() {
    document.getElementById('services').scrollIntoView({
        behavior: 'smooth'
    });
}

let cart = [];
let cartTotal = 0;

function addToCart(serviceName, price) {
    const existingItem = cart.find(item => item.name === serviceName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: serviceName, price: price, quantity: 1 });
    }
    
    updateCartDisplay();
}

function removeFromCart(serviceName) {
    cart = cart.filter(item => item.name !== serviceName);
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>No added items</p>';
        cartTotal = 0;
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; padding: 0.5rem; background: #f9f9f9; border-radius: 5px;">
                <span>${item.name} x${item.quantity}</span>
                <span>$${item.price * item.quantity}</span>
            </div>
        `).join('');
        
        cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    cartTotalSpan.textContent = cartTotal;
}

function bookService(event) {
    event.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    if (cart.length === 0) {
        alert('Please add items to cart before booking!');
        return;
    }
    
    // Here you can add EmailJS integration
    alert(`Booking confirmed for ${fullName}!\nTotal: $${cartTotal}\nWe will contact you soon.`);
    
    // Reset form and cart
    document.getElementById('fullName').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
    cart = [];
    updateCartDisplay();
}

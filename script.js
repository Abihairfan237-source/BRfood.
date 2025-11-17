
let cart = [];
const cartCount   = document.getElementById('cartCount');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotal   = document.getElementById('cartTotal');

const loginModal   = document.getElementById('loginModal');
const signupModal  = document.getElementById('signupModal');
const cartModal    = document.getElementById('cartModal');
const paymentModal = document.getElementById('paymentModal');
const successMsg   = document.getElementById('successMsg');


document.getElementById('loginBtn').onclick = () => loginModal.style.display = 'flex';
document.getElementById('cartBtn').onclick  = () => { updateCart(); cartModal.style.display = 'flex'; };

document.querySelectorAll('.close').forEach(c => c.onclick = () => c.closest('.modal').style.display = 'none');
window.onclick = e => { if (e.target.classList.contains('modal')) e.target.style.display = 'none'; };

document.getElementById('showSignup').onclick = e => { e.preventDefault(); loginModal.style.display = 'none'; signupModal.style.display = 'flex'; };
document.getElementById('showLogin').onclick  = e => { e.preventDefault(); signupModal.style.display = 'none'; loginModal.style.display = 'flex'; };

document.getElementById('loginForm').onsubmit = e => { e.preventDefault(); showSuccess('Logged in successfully!'); loginModal.style.display = 'none'; };
document.getElementById('signupForm').onsubmit = e => { e.preventDefault(); showSuccess('Account created! Welcome!'); signupModal.style.display = 'none'; };

document.querySelectorAll('.add-cart').forEach(btn => {
    btn.onclick = () => {
        const name  = btn.dataset.name;
        const price = parseInt(btn.dataset.price);
        cart.push({ name, price });
        updateCartCount();
        showSuccess(`${name} added to cart!`);
    };
});

function updateCartCount() { cartCount.textContent = cart.length; }

function updateCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    cart.forEach((item, i) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<span>${item.name} - Rs ${item.price}</span>
                         <button onclick="removeFromCart(${i})">Remove</button>`;
        cartItemsDiv.appendChild(div);
    });
    cartTotal.textContent = `Total: Rs ${total}`;
}
window.removeFromCart = i => {
    const removed = cart.splice(i, 1)[0];
    updateCart(); updateCartCount();
    showSuccess(`${removed.name} removed.`);
};

document.getElementById('checkoutBtn').onclick = () => {
    if (cart.length === 0) { alert('Cart is empty!'); return; }
    cartModal.style.display = 'none';
    paymentModal.style.display = 'flex';
};

document.getElementById('paymentForm').onsubmit = e => {
    e.preventDefault();
    paymentModal.style.display = 'none';
    cart = []; updateCartCount(); updateCart();
    showSuccess('Your order is on the way, enjoy it!');
};

document.querySelectorAll('.rating button').forEach(btn => {
    btn.onclick = () => {
        btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    };
});
document.getElementById('submitFeedback').onclick = () => showSuccess('Thank you for your feedback!');

function showSuccess(msg) {
    successMsg.textContent = msg;
    successMsg.classList.add('show');
    setTimeout(() => successMsg.classList.remove('show'), 3000);
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        const cat = tab.dataset.category;
        document.querySelectorAll('.menu-card').forEach(card => {
            card.style.display = (card.dataset.category === cat) ? 'block' : 'none';
        });
    });
});

document.getElementById('contactForm').onsubmit = e => {
    e.preventDefault();
    showSuccess('Message sent! We’ll reply soon.');
    e.target.reset();
};

document.querySelectorAll('a[href="#contact"]').forEach(l => {
    l.addEventListener('click', e => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); });
});
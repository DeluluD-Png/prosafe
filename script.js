// Data
const products = [
    { id: '1', name: 'ProSafe Kids', description: 'Lightweight safety footwear for school-going girls.', price: 1800, image: 'https://images.unsplash.com/photo-1564714075007-d1c5b66ff44b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAxMTZ8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBnaXJsJTIwc2hvZXMlMjBydW5uaW5nfGVufDB8fHx8MTc2NDA0ODQ5Nnww&ixlib=rb-4.1.0&q=85' },
    { id: '2', name: 'ProSafe Move', description: 'Sneakers for college students & young professionals.', price: 2200, image: 'https://images.unsplash.com/photo-1588117305388-c2631a279f82?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAxMTZ8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNuZWFrZXJzJTIwdXJiYW4lMjBmYXNoaW9ufGVufDB8fHx8MTc2NDA0ODQ5Nnww&ixlib=rb-4.1.0&q=85' },
    { id: '3', name: 'ProSafe Grace', description: 'Stylish flats and heels for working women.', price: 1600, image: 'https://images.unsplash.com/photo-1568793261548-0eb192e62c49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAxMTZ8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHByb2Zlc3Npb25hbCUyMHNob2VzJTIwb2ZmaWNlfGVufDB8fHx8MTc2NDA0ODQ5Nnww&ixlib=rb-4.1.0&q=85' },
    { id: '4', name: 'ProSafe Senior', description: 'Soft cushioned footwear with easy activation.', price: 2400, image: 'https://images.unsplash.com/photo-1609440421762-590c2d12d49e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAxMTZ8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY29tZm9ydGFibGUlMjBzaG9lcyUyMHdhbGtpbmd8ZW58MHx8fHwxNzY0MDQ4NDk2fDA&ixlib=rb-4.1.0&q=85' },
];

// State
let cart = JSON.parse(localStorage.getItem('prosafe-cart')) || [];
let user = JSON.parse(localStorage.getItem('prosafe-user')) || null;

// Init
console.log('ProSafe Script Loaded');

// Make functions global for HTML onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleCart = toggleCart;
window.checkout = checkout;
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.resetLogin = resetLogin;
window.handleSendOtp = handleSendOtp;
window.handleVerifyOtp = handleVerifyOtp;
window.logout = logout;
window.openSyncModal = openSyncModal;
window.closeSyncModal = closeSyncModal;
window.finishSync = finishSync;
window.openDashboard = openDashboard;
window.closeDashboard = closeDashboard;
window.handleTriggerSOS = handleTriggerSOS;
window.handlePlaySound = handlePlaySound;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Ready');
    try {
        renderProducts();
        updateCartUI();
        updateAuthUI();
        lucide.createIcons();
    } catch (e) {
        console.error('Initialization Error:', e);
    }

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        const logoText = document.getElementById('nav-logo-text');
        const links = document.querySelectorAll('.nav-link');
        const icons = document.querySelectorAll('.nav-icon');
        
        if (window.scrollY > 20) {
            nav.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-md', 'py-4');
            nav.classList.remove('bg-transparent', 'py-6');
            logoText.classList.add('text-brand-black');
            logoText.classList.remove('text-white');
            links.forEach(l => l.classList.add('text-gray-700'));
            links.forEach(l => l.classList.remove('text-gray-200'));
            icons.forEach(i => i.classList.add('text-brand-black'));
            icons.forEach(i => i.classList.remove('text-white'));
        } else {
            nav.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-md', 'py-4');
            nav.classList.add('bg-transparent', 'py-6');
            logoText.classList.remove('text-brand-black');
            logoText.classList.add('text-white');
            links.forEach(l => l.classList.remove('text-gray-700'));
            links.forEach(l => l.classList.add('text-gray-200'));
            icons.forEach(i => i.classList.remove('text-brand-black'));
            icons.forEach(i => i.classList.add('text-white'));
        }
    });
});

// Products
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(p => `
        <div class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
            <div class="h-64 overflow-hidden relative">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-brand-black">₹${p.price}</div>
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="text-xl font-bold mb-2 text-gray-800">${p.name}</h3>
                <p class="text-gray-600 text-sm mb-6 flex-1">${p.description}</p>
                <button onclick="addToCart('${p.id}')" class="w-full bg-brand-black text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-brand-blue transition-colors group-hover:shadow-lg">
                    <i data-lucide="shopping-cart" class="w-4 h-4"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Cart Logic
function addToCart(id) {
    console.log('Adding to cart:', id);
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    toggleCart(true);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) removeFromCart(id);
        else saveCart();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('prosafe-cart', JSON.stringify(cart));
}

function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const mobileBadge = document.getElementById('mobile-cart-badge');
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    
    if (count > 0) {
        badge.textContent = count;
        badge.classList.remove('hidden');
        mobileBadge.textContent = count;
        mobileBadge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
        mobileBadge.classList.add('hidden');
    }

    const itemsContainer = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    const totalEl = document.getElementById('cart-total');

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="text-center text-gray-500 mt-10">
                <p class="text-lg">Your cart is empty.</p>
                <button onclick="toggleCart()" class="mt-4 text-brand-blue font-medium hover:underline">Continue Shopping</button>
            </div>
        `;
        footer.classList.add('hidden');
    } else {
        itemsContainer.innerHTML = cart.map(item => `
            <div class="flex gap-4">
                <div class="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1">
                    <h3 class="font-bold text-gray-800">${item.name}</h3>
                    <p class="text-brand-blue font-medium">₹${item.price}</p>
                    <div class="flex items-center gap-3 mt-2">
                        <button onclick="updateQuantity('${item.id}', -1)" class="p-1 rounded-full hover:bg-gray-100"><i data-lucide="minus" class="w-4 h-4"></i></button>
                        <span class="font-medium w-6 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)" class="p-1 rounded-full hover:bg-gray-100"><i data-lucide="plus" class="w-4 h-4"></i></button>
                        <button onclick="removeFromCart('${item.id}')" class="ml-auto text-red-500 hover:text-red-600 p-1"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
        footer.classList.remove('hidden');
        const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
        totalEl.textContent = `₹${total}`;
        lucide.createIcons();
    }
}

function toggleCart(forceOpen = false) {
    console.log('Toggling cart');
    const modal = document.getElementById('cart-modal');
    const content = document.getElementById('cart-content');
    if (modal.classList.contains('hidden') || forceOpen === true) {
        modal.classList.remove('hidden');
        setTimeout(() => content.classList.remove('translate-x-full'), 10);
    } else {
        content.classList.add('translate-x-full');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

function checkout() {
    alert('Thank you for your purchase! Your order has been placed successfully.');
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Auth Logic
function updateAuthUI() {
    const section = document.getElementById('auth-section');
    if (user) {
        section.innerHTML = `
            <div class="flex items-center gap-4">
                <button onclick="openSyncModal()" class="flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors bg-white/10 text-white hover:bg-white/20">
                    <i data-lucide="smartphone" class="w-4 h-4"></i> Sync Shoe
                </button>
                <div class="relative group">
                    <button class="p-2 rounded-full hover:bg-gray-100/20 transition-colors text-white">
                        <i data-lucide="user" class="w-6 h-6"></i>
                    </button>
                    <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 hidden group-hover:block border border-gray-100">
                        <div class="px-4 py-2 border-b border-gray-100">
                            <p class="text-sm text-gray-500">Signed in as</p>
                            <p class="font-bold text-gray-800 truncate">+91 ${user.phoneNumber}</p>
                        </div>
                        <button onclick="logout()" class="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 text-sm font-medium">Logout</button>
                    </div>
                </div>
            </div>
        `;
    } else {
        section.innerHTML = `<button onclick="openLoginModal()" class="px-6 py-2 rounded-full font-bold transition-all bg-white text-brand-black hover:bg-gray-100">Login</button>`;
    }
    lucide.createIcons();
}

function openLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.add('hidden');
    resetLogin();
}

function resetLogin() {
    document.getElementById('phone-form').classList.remove('hidden');
    document.getElementById('otp-form').classList.add('hidden');
    document.getElementById('phone-input').value = '';
    document.getElementById('otp-input').value = '';
    document.getElementById('login-error').classList.add('hidden');
}

async function handleSendOtp(e) {
    e.preventDefault();
    const phone = document.getElementById('phone-input').value;
    if (phone.length < 10) return;
    
    try {
        const res = await fetch('https://backend.youware.com/api/auth/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phoneNumber: phone })
        });
        const data = await res.json();
        if (data.success) {
            document.getElementById('phone-form').classList.add('hidden');
            document.getElementById('otp-form').classList.remove('hidden');
            document.getElementById('otp-phone-display').textContent = '+91 ' + phone;
            if (data.debug_otp) {
                const debugEl = document.getElementById('debug-otp');
                debugEl.textContent = 'Demo OTP: ' + data.debug_otp;
                debugEl.classList.remove('hidden');
            }
        } else {
            showLoginError(data.error || 'Failed to send OTP');
        }
    } catch (err) {
        showLoginError('Network error');
    }
}

async function handleVerifyOtp(e) {
    e.preventDefault();
    const phone = document.getElementById('phone-input').value;
    const otp = document.getElementById('otp-input').value;
    
    try {
        const res = await fetch('https://backend.youware.com/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phoneNumber: phone, otp })
        });
        const data = await res.json();
        if (data.success) {
            user = { phoneNumber: phone };
            localStorage.setItem('prosafe-user', JSON.stringify(user));
            updateAuthUI();
            closeLoginModal();
        } else {
            showLoginError(data.error || 'Invalid OTP');
        }
    } catch (err) {
        showLoginError('Network error');
    }
}

function showLoginError(msg) {
    const el = document.getElementById('login-error');
    el.textContent = msg;
    el.classList.remove('hidden');
}

function logout() {
    user = null;
    localStorage.removeItem('prosafe-user');
    updateAuthUI();
    closeDashboard();
}

// Sync Logic
function openSyncModal() {
    document.getElementById('sync-modal').classList.remove('hidden');
    const title = document.getElementById('sync-title');
    const desc = document.getElementById('sync-desc');
    const icon = document.getElementById('sync-icon');
    const ripple = document.getElementById('sync-ripple');
    const action = document.getElementById('sync-action');

    title.textContent = 'Searching...';
    desc.textContent = 'Make sure your shoes are within range.';
    icon.setAttribute('data-lucide', 'bluetooth');
    icon.classList.remove('text-green-500');
    icon.classList.add('text-brand-blue');
    ripple.classList.remove('hidden');
    action.classList.add('hidden');
    lucide.createIcons();

    setTimeout(() => { title.textContent = 'Device Found!'; desc.textContent = 'ProSafe X-Series detected.'; }, 2000);
    setTimeout(() => { title.textContent = 'Syncing Data...'; desc.textContent = 'Transferring health & location data.'; }, 3500);
    setTimeout(() => {
        title.textContent = 'Successfully Synced!';
        desc.textContent = 'Your dashboard is now up to date.';
        icon.setAttribute('data-lucide', 'check-circle-2');
        icon.classList.remove('text-brand-blue');
        icon.classList.add('text-green-500');
        ripple.classList.add('hidden');
        action.classList.remove('hidden');
        lucide.createIcons();
    }, 5500);
}

function closeSyncModal() {
    document.getElementById('sync-modal').classList.add('hidden');
}

function finishSync() {
    closeSyncModal();
    openDashboard();
}

// Dashboard Logic
function openDashboard() {
    document.getElementById('dashboard-modal').classList.remove('hidden');
    fetchDeviceStatus();
}

function closeDashboard() {
    document.getElementById('dashboard-modal').classList.add('hidden');
}

async function fetchDeviceStatus() {
    try {
        const res = await fetch('https://backend.youware.com/api/device/status');
        const data = await res.json();
        document.getElementById('battery-bar').style.width = data.battery + '%';
        document.getElementById('battery-text').textContent = data.battery + '%';
        document.getElementById('gps-address').textContent = data.gps.address;
    } catch (err) {
        console.error(err);
    }
}

async function handleTriggerSOS() {
    if (!confirm('Are you sure?')) return;
    try {
        const res = await fetch('https://backend.youware.com/api/device/trigger-sos', { method: 'POST' });
        const data = await res.json();
        alert(data.message);
    } catch (err) { alert('Failed'); }
}

async function handlePlaySound() {
    try {
        const res = await fetch('https://backend.youware.com/api/device/play-sound', { method: 'POST' });
        const data = await res.json();
        alert(data.message);
    } catch (err) { alert('Failed'); }
}

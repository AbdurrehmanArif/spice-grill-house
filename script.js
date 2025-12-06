// ===== CART STATE =====
let cart = [];
const DELIVERY_FEE = 150;
const API_URL = 'http://localhost:5000/api';

// ===== VOICE STATE =====
let isListening = false;
let voiceOutputEnabled = true;
let recognition = null;
let synthesis = window.speechSynthesis;

// Initialize Speech Recognition
function initSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US'; // English only for text recognition

        recognition.onstart = () => {
            isListening = true;
            updateVoiceUI(true);
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            // Update input with interim results
            if (interimTranscript) {
                document.getElementById('chatInput').value = interimTranscript;
            }

            // Send final result
            if (finalTranscript) {
                document.getElementById('chatInput').value = finalTranscript;
                stopListening();
                sendChatMessage(true); // true = from voice
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            stopListening();
            if (event.error === 'no-speech') {
                addChatMessage('🎤 Kuch sunai nahi diya. Dobara try karein!', 'bot');
            }
        };

        recognition.onend = () => {
            stopListening();
        };

        return true;
    }
    return false;
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
    setupCategoryButtons();
    setupCheckoutForm();

    // Initialize voice features
    if (!initSpeechRecognition()) {
        console.log('Speech recognition not supported');
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn) voiceBtn.style.display = 'none';
    }
});

// ===== MENU RENDERING =====
function renderMenu(category) {
    const menuGrid = document.getElementById('menuGrid');
    const menuTitle = document.getElementById('menuTitle');

    let filteredItems = category === 'all'
        ? menuData
        : menuData.filter(item => item.category === category);

    // Update title
    const categoryNames = {
        'all': '🍽️ Our Menu',
        'deals': '🎁 Deals & Combos',
        'burgers': '🍔 Burgers',
        'chicken': '🍗 Chicken',
        'pizza': '🍕 Pizza',
        'wraps': '🌯 Wraps & Rolls',
        'rice': '🍚 Rice',
        'sides': '🍟 Sides',
        'drinks': '🥤 Drinks',
        'desserts': '🍨 Desserts'
    };
    menuTitle.textContent = categoryNames[category] || '🍽️ Our Menu';

    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" data-id="${item.id}">
            ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
            <div class="menu-card-image">${item.emoji}</div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-desc">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">Rs ${item.price}</span>
                    <button class="btn-add" onclick="addToCart(${item.id})">
                        <span>+</span> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== CATEGORY FILTERING =====
function setupCategoryButtons() {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category);
        });
    });
}

// ===== CART FUNCTIONS =====
function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartUI();
    showAddedFeedback(itemId);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartUI();
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartDelivery = document.getElementById('cartDelivery');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <p>Your cart is empty</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">Rs ${item.price}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = cart.length > 0 ? DELIVERY_FEE : 0;
    const total = subtotal + delivery;

    cartSubtotal.textContent = `Rs ${subtotal}`;
    cartDelivery.textContent = `Rs ${delivery}`;
    cartTotal.textContent = `Rs ${total}`;
}

function showAddedFeedback(itemId) {
    const btn = document.querySelector(`.menu-card[data-id="${itemId}"] .btn-add`);
    if (btn) {
        btn.classList.add('added');
        btn.innerHTML = '✓ Added';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<span>+</span> Add';
        }, 1500);
    }
}

// ===== CART SIDEBAR =====
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
}

// ===== CHECKOUT MODAL =====
function openCheckoutModal() {
    if (cart.length === 0) return;

    toggleCart(); // Close cart sidebar

    const modal = document.getElementById('checkoutModal');
    const summaryItems = document.getElementById('orderSummaryItems');
    const summaryTotal = document.getElementById('summaryTotal');

    // Populate order summary
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.quantity}x ${item.name}</span>
            <span>Rs ${item.price * item.quantity}</span>
        </div>
    `).join('') + `
        <div class="summary-item">
            <span>Delivery</span>
            <span>Rs ${DELIVERY_FEE}</span>
        </div>
    `;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + DELIVERY_FEE;
    summaryTotal.textContent = `Rs ${total}`;

    modal.classList.add('open');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('open');
}

// ===== CHECKOUT FORM =====
function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const address = document.getElementById('customerAddress').value;
        const notes = document.getElementById('orderNotes').value;

        // Generate tracker ID
        const trackerId = generateTrackerId();

        // Create order object
        const order = {
            trackerId,
            customer: { name, phone, address, notes },
            items: cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            delivery: DELIVERY_FEE,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + DELIVERY_FEE,
            timestamp: new Date().toISOString()
        };

        // Save to localStorage
        saveOrder(order);

        // Show confirmation
        closeCheckoutModal();
        showOrderConfirmation(trackerId);

        // Clear cart
        cart = [];
        updateCartUI();
        form.reset();
    });
}

function generateTrackerId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'SGH-';
    for (let i = 0; i < 6; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// ===== ORDER CONFIRMATION =====
function showOrderConfirmation(trackerId) {
    const modal = document.getElementById('confirmModal');
    document.getElementById('trackerIdDisplay').textContent = trackerId;
    modal.classList.add('open');
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('open');
}

function copyTrackerId() {
    const trackerId = document.getElementById('trackerIdDisplay').textContent;
    navigator.clipboard.writeText(trackerId).then(() => {
        const btn = document.querySelector('.btn-copy');
        btn.textContent = '✓ Copied!';
        setTimeout(() => {
            btn.textContent = '📋 Copy';
        }, 2000);
    });
}

// ===== TRACK ORDER =====
function openTrackModal() {
    document.getElementById('trackModal').classList.add('open');
}

function closeTrackModal() {
    document.getElementById('trackModal').classList.remove('open');
    document.getElementById('trackId').value = '';
    document.getElementById('trackResult').classList.remove('show');
}

function trackOrder() {
    const trackId = document.getElementById('trackId').value.toUpperCase().trim();
    const resultDiv = document.getElementById('trackResult');

    if (!trackId) {
        resultDiv.innerHTML = '<p style="color: var(--primary);">Please enter a tracker ID</p>';
        resultDiv.classList.add('show');
        return;
    }

    // Check localStorage for order
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.trackerId === trackId);

    if (order) {
        // Simulate order status based on time
        const orderTime = new Date(order.timestamp);
        const now = new Date();
        const minutesPassed = (now - orderTime) / (1000 * 60);

        let status, icon, message;
        if (minutesPassed < 10) {
            status = 'Order Confirmed';
            icon = '📝';
            message = 'Your order has been received and is being prepared.';
        } else if (minutesPassed < 25) {
            status = 'Being Prepared';
            icon = '👨‍🍳';
            message = 'Our chefs are preparing your delicious food!';
        } else if (minutesPassed < 40) {
            status = 'On The Way';
            icon = '🚚';
            message = 'Your order is out for delivery!';
        } else {
            status = 'Delivered';
            icon = '✅';
            message = 'Your order has been delivered. Enjoy!';
        }

        resultDiv.innerHTML = `
            <div class="track-status">
                <span class="track-status-icon">${icon}</span>
                <div class="track-status-text">
                    <h4>${status}</h4>
                    <p>${message}</p>
                </div>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                <p style="color: var(--text-secondary); font-size: 0.9rem;">
                    <strong>Customer:</strong> ${order.customer.name}<br>
                    <strong>Total:</strong> Rs ${order.total}<br>
                    <strong>Address:</strong> ${order.customer.address}
                </p>
            </div>
        `;
    } else {
        // If not in localStorage, show simulated status
        if (trackId.startsWith('SGH-')) {
            resultDiv.innerHTML = `
                <div class="track-status">
                    <span class="track-status-icon">👨‍🍳</span>
                    <div class="track-status-text">
                        <h4>Being Prepared</h4>
                        <p>Your order is being prepared by our chefs!</p>
                    </div>
                </div>
            `;
        } else {
            resultDiv.innerHTML = '<p style="color: var(--primary);">Order not found. Please check your tracker ID.</p>';
        }
    }

    resultDiv.classList.add('show');
}

// ===== CHAT WIDGET =====
function toggleChat() {
    const widget = document.getElementById('chatWidget');
    const fab = document.getElementById('chatFab');
    widget.classList.toggle('open');
    fab.classList.toggle('active');
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage(fromVoice = false) {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    // Add user message (mark if from voice)
    addChatMessage(message, 'user', fromVoice);
    input.value = '';

    // Show typing indicator
    const typingId = addTypingIndicator();

    try {
        // Try to call the API
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message })
        });

        if (response.ok) {
            const data = await response.json();
            removeTypingIndicator(typingId);
            addChatMessage(data.reply, 'bot', false, true); // speak = true
        } else {
            throw new Error('API error');
        }
    } catch (error) {
        // Fallback to local responses
        removeTypingIndicator(typingId);
        const reply = getLocalResponse(message);
        addChatMessage(reply, 'bot', false, true); // speak = true
    }
}

function addChatMessage(text, sender, fromVoice = false, shouldSpeak = false) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}${fromVoice ? ' voice-message' : ''}`;
    messageDiv.innerHTML = `<div class="message-content">${text}</div>`;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    // Speak bot messages if voice output is enabled
    if (sender === 'bot' && shouldSpeak) {
        speakText(text);
    }
}

function addTypingIndicator() {
    const messagesDiv = document.getElementById('chatMessages');
    const id = 'typing-' + Date.now();
    const typingDiv = document.createElement('div');
    typingDiv.id = id;
    typingDiv.className = 'message bot';
    typingDiv.innerHTML = '<div class="message-content"><span class="loading"></span></div>';
    messagesDiv.appendChild(typingDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return id;
}

function removeTypingIndicator(id) {
    const element = document.getElementById(id);
    if (element) element.remove();
}

function getLocalResponse(message) {
    const msg = message.toLowerCase();

    if (msg.includes('menu') || msg.includes('food') || msg.includes('eat')) {
        return "Check out our menu! 🍔🍗🍕<br><br>Categories: Deals, Burgers, Chicken, Pizza, Wraps, Rice, Sides, Drinks, Desserts.<br><br>We have 56+ items! Which category would you like to see?";
    }
    if (msg.includes('burger') || msg.includes('zinger')) {
        return "Our burger options:<br>🍔 Zinger Burger - Rs 350<br>🍔 Mighty Zinger - Rs 550<br>🍔 Beef Burger - Rs 400<br>🍔 Tower Burger - Rs 699<br><br>Click ADD on the menu to order!";
    }
    if (msg.includes('deal') || msg.includes('offer') || msg.includes('combo')) {
        return "Today's best deals! 🎁<br><br>• Zinger Deal: Rs 550<br>• Family Feast: Rs 2200<br>• Broast Party: Rs 1899<br>• Student Meal: Rs 399<br><br>Select 'Deals' from the menu to see all offers!";
    }
    if (msg.includes('delivery') || msg.includes('time')) {
        return "🚚 Delivery takes 30-45 minutes!<br>📦 Delivery charges: Rs 150<br>🆓 FREE delivery within 3km!";
    }
    if (msg.includes('timing') || msg.includes('open') || msg.includes('hours')) {
        return "⏰ We are open daily from 12 PM to 12 AM! What would you like to order today?";
    }
    if (msg.includes('track')) {
        return "To track your order, click the 🔍 Track Order button in the header. Enter your Tracker ID that you received when the order was confirmed.";
    }
    // Website & Contact Details
    if (msg.includes('website') || msg.includes('site') || msg.includes('link')) {
        return "🌐 Our website: <strong>www.spicegrillhouse.com</strong><br><br>You can order online, view menu, and check deals here!";
    }
    if (msg.includes('contact') || msg.includes('phone') || msg.includes('call') || msg.includes('number')) {
        return "📞 Contact Details:<br><br>• Helpline: <strong>021-111-SPICE (77423)</strong><br>• WhatsApp: <strong>0300-7742300</strong><br>• Email: order@spicegrillhouse.com<br><br>We're available 12 PM - 12 AM!";
    }
    if (msg.includes('whatsapp') || msg.includes('wa')) {
        return "📱 Order via WhatsApp:<br><strong>0300-7742300</strong><br><br>Send us a direct message with your order!";
    }
    if (msg.includes('social') || msg.includes('facebook') || msg.includes('fb') || msg.includes('instagram') || msg.includes('insta')) {
        return "📱 Follow us on Social Media:<br><br>• Facebook: <strong>facebook.com/SpiceGrillHouse</strong><br>• Instagram: <strong>@spicegrillhouse</strong><br><br>Stay updated with latest deals and offers! 🎉";
    }
    if (msg.includes('address') || msg.includes('location') || msg.includes('branch') || msg.includes('where')) {
        return "📍 Our branches:<br><br>• Karachi (multiple locations)<br>• Lahore<br>• Islamabad<br>• Rawalpindi<br>• Faisalabad<br><br>Select your location in the header to find the nearest branch!";
    }
    if (msg.includes('email') || msg.includes('mail')) {
        return "📧 Email: <strong>order@spicegrillhouse.com</strong><br><br>Contact us for queries, feedback, or complaints!";
    }
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        return "Hello! 👋 Welcome to Spice Grill House! How can I help you today? Feel free to browse the menu or ask me anything!";
    }
    if (msg.includes('thanks') || msg.includes('thank you')) {
        return "You're welcome! 🙏 Thank you for choosing Spice Grill House. Is there anything else I can help you with?";
    }

    return "I'm here to help! 😊 You can browse the menu, place an order, or ask me any questions!<br><br>Popular items: Zinger Burger, Broast, Pizza. What would you like to try?";
}

// ===== VOICE CONTROL FUNCTIONS =====

// Toggle voice input (microphone)
function toggleVoiceInput() {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    if (recognition) {
        try {
            recognition.start();
        } catch (e) {
            console.error('Recognition error:', e);
        }
    } else {
        addChatMessage('🎤 Voice input is not supported in your browser. Please use Chrome.', 'bot');
    }
}

function stopListening() {
    isListening = false;
    updateVoiceUI(false);
    if (recognition) {
        try {
            recognition.stop();
        } catch (e) {
            // Ignore errors when stopping
        }
    }
}

function updateVoiceUI(listening) {
    const voiceBtn = document.getElementById('voiceBtn');
    const voiceIndicator = document.getElementById('voiceIndicator');
    const chatStatus = document.getElementById('chatStatus');

    if (voiceBtn) {
        voiceBtn.classList.toggle('listening', listening);
        voiceBtn.textContent = listening ? '⏹️' : '🎤';
    }

    if (voiceIndicator) {
        voiceIndicator.classList.toggle('active', listening);
    }

    if (chatStatus) {
        chatStatus.textContent = listening ? 'Listening...' : 'Online';
        chatStatus.classList.toggle('listening', listening);
    }
}

// Toggle voice output (speaker)
function toggleVoiceOutput() {
    voiceOutputEnabled = !voiceOutputEnabled;
    const voiceToggle = document.getElementById('voiceToggle');

    if (voiceToggle) {
        voiceToggle.textContent = voiceOutputEnabled ? '🔊' : '🔇';
        voiceToggle.classList.toggle('active', voiceOutputEnabled);
        voiceToggle.classList.toggle('muted', !voiceOutputEnabled);
    }

    // Stop any ongoing speech
    if (!voiceOutputEnabled && synthesis) {
        synthesis.cancel();
    }
}

// Text-to-Speech function
function speakText(text) {
    if (!voiceOutputEnabled || !synthesis) return;

    // Cancel any ongoing speech
    synthesis.cancel();

    // Remove HTML tags and clean text
    const cleanText = text
        .replace(/<br\s*\/?>/gi, '. ')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Try to find an ENGLISH MALE voice
    const voices = synthesis.getVoices();

    // Priority: English male voices
    let selectedVoice = voices.find(v =>
        v.lang.startsWith('en') && (
            v.name.toLowerCase().includes('male') ||
            v.name.toLowerCase().includes('david') ||
            v.name.toLowerCase().includes('mark') ||
            v.name.toLowerCase().includes('james') ||
            v.name.toLowerCase().includes('google us english male') ||
            v.name.toLowerCase().includes('google uk english male')
        )
    );

    if (!selectedVoice) {
        // Fallback to any English voice
        selectedVoice = voices.find(v => v.lang.startsWith('en-US'));
    }

    if (!selectedVoice) {
        // Fallback to any English voice
        selectedVoice = voices.find(v => v.lang.startsWith('en'));
    }

    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    utterance.lang = 'en-US'; // Force English

    utterance.rate = 0.9;
    utterance.pitch = 0.8; // Lower pitch for male voice
    utterance.volume = 1;

    synthesis.speak(utterance);
}

// Load voices when available
if (synthesis) {
    synthesis.onvoiceschanged = () => {
        // Voices loaded
    };
}


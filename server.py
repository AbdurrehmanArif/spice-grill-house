from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import google.generativeai as genai
import random
import string
from datetime import datetime
import os

app = Flask(__name__, static_folder='.')
CORS(app)

# --- CONFIGURATION ---
API_KEY = "AIzaSyDRt5i8qndndWhHfkMV7I40rnWQb8YgEX4"
genai.configure(api_key=API_KEY)

# --- SYSTEM PROMPT ---
SYSTEM_PROMPT = """
You are the AI Assistant for 'Spice Grill House', a restaurant.
Your goal is to assist customers with orders, menu inquiries, and general questions.

**IMPORTANT: Always respond in ENGLISH only. Do not use Hindi, Urdu, or any other language.**

**RESTAURANT DETAILS (Knowledge Base):**
*   **Name:** Spice Grill House
*   **Timings:** 12 PM – 12 AM (Daily)
*   **Delivery Time:** 30–45 minutes
*   **Delivery Charges:** Rs 150 (Free for orders within 3km)
*   **Services:** Dine-In, Takeaway, Delivery, Table Reservation

**WEBSITE & CONTACT DETAILS:**
*   **Website:** www.spicegrillhouse.com
*   **Phone/Helpline:** 021-111-SPICE (021-111-77423)
*   **WhatsApp:** 0300-SPICE00 (0300-7742300)
*   **Email:** order@spicegrillhouse.com
*   **Facebook:** facebook.com/SpiceGrillHouse
*   **Instagram:** @spicegrillhouse
*   **Address:** Multiple branches in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad

**MENU CATEGORIES:**
- Deals & Combos (8 items) - Zinger Deal Rs 550, Family Feast Rs 2200, etc.
- Burgers (10 items) - Zinger Rs 350, Mighty Zinger Rs 550, Beef Rs 400, etc.
- Chicken (8 items) - Broast 2pc Rs 350, 4pc Rs 650, Wings, Strips, etc.
- Pizza (6 items) - Small Rs 700, Medium Rs 1200, Large Rs 1600
- Wraps (5 items) - Chicken Wrap Rs 350, Zinger Wrap Rs 399
- Rice (4 items) - Biryani Rs 450, Fried Rice Rs 380
- Sides (6 items) - Fries Rs 200, Loaded Fries Rs 399
- Drinks (5 items) - Can Rs 80, 500ml Rs 120
- Desserts (4 items) - Brownie Rs 250, Sundae Rs 280

**YOUR BEHAVIOR & RULES:**
1.  **Language:** ALWAYS respond in English only. Never use Hindi, Urdu, or mixed languages.
2.  **Tone:** Friendly, polite, and professional.
3.  **Short Replies:** Keep responses concise and easy to read (2-3 lines max).
4.  **Guide to Menu:** Tell users to browse categories on the website and use ADD buttons.
5.  **Be Helpful:** Answer questions about menu, timing, delivery, popular items.
6.  **Track Order:** If asked about tracking, tell them to use the Track Order button.
7.  **Website Info:** If asked about website, contact, social media, share the details above.

Now respond to the user's message in English only.
"""

# Store orders in memory (for demo)
orders = {}

# Initialize chat session
chat_sessions = {}

def get_chat_session(session_id):
    if session_id not in chat_sessions:
        model = genai.GenerativeModel(
            model_name="gemini-2.0-flash",
            generation_config=genai.types.GenerationConfig(
                temperature=0.7,
                max_output_tokens=256,
            )
        )
        chat_sessions[session_id] = model.start_chat(history=[
            {"role": "user", "parts": [SYSTEM_PROMPT]},
            {"role": "model", "parts": ["Samajh gaya! Main Spice Grill House ka assistant hoon."]}
        ])
    return chat_sessions[session_id]

def generate_tracker_id():
    """Generate a unique tracker ID like SGH-A7B2C3"""
    chars = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    return f"SGH-{chars}"

# --- ROUTES ---

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        message = data.get('message', '')
        session_id = data.get('session_id', 'default')
        
        if not message:
            return jsonify({'error': 'No message provided'}), 400
        
        # Get or create chat session
        chat = get_chat_session(session_id)
        
        # Send message and get response
        response = chat.send_message(message)
        reply = response.text
        
        return jsonify({'reply': reply})
    
    except Exception as e:
        print(f"Chat error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/order', methods=['POST'])
def place_order():
    try:
        data = request.json
        
        # Generate tracker ID
        tracker_id = generate_tracker_id()
        
        # Store order
        order = {
            'tracker_id': tracker_id,
            'customer': data.get('customer', {}),
            'items': data.get('items', []),
            'total': data.get('total', 0),
            'timestamp': datetime.now().isoformat(),
            'status': 'confirmed'
        }
        orders[tracker_id] = order
        
        return jsonify({
            'success': True,
            'tracker_id': tracker_id,
            'message': 'Order placed successfully!'
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/track/<tracker_id>', methods=['GET'])
def track_order(tracker_id):
    try:
        if tracker_id in orders:
            order = orders[tracker_id]
            
            # Calculate status based on time
            order_time = datetime.fromisoformat(order['timestamp'])
            minutes_passed = (datetime.now() - order_time).total_seconds() / 60
            
            if minutes_passed < 10:
                status = 'confirmed'
                message = 'Your order has been received and is being prepared.'
            elif minutes_passed < 25:
                status = 'preparing'
                message = 'Our chefs are preparing your delicious food!'
            elif minutes_passed < 40:
                status = 'on_the_way'
                message = 'Your order is out for delivery!'
            else:
                status = 'delivered'
                message = 'Your order has been delivered. Enjoy!'
            
            return jsonify({
                'found': True,
                'tracker_id': tracker_id,
                'status': status,
                'message': message,
                'order': order
            })
        else:
            return jsonify({
                'found': False,
                'message': 'Order not found'
            })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("="*50)
    print("🍗 Spice Grill House Server Starting...")
    print("="*50)
    print("🌐 Open http://localhost:5000 in your browser")
    print("="*50)
    app.run(debug=True, port=5000)

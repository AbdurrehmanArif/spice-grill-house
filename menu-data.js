// Menu Data - 45+ Items for Spice Grill House
const menuData = [
    // ===== DEALS (8 items) =====
    {
        id: 1,
        name: "Zinger Deal",
        description: "Zinger Burger + Fries + Drink",
        price: 550,
        category: "deals",
        emoji: "🎁",
        badge: "Popular"
    },
    {
        id: 2,
        name: "Family Feast",
        description: "4 Burgers + 2 Large Fries + 4 Drinks",
        price: 2200,
        category: "deals",
        emoji: "👨‍👩‍👧‍👦",
        badge: "Best Value"
    },
    {
        id: 3,
        name: "Broast Party",
        description: "8pc Broast + 2 Large Fries + Coleslaw + 1.5L Drink",
        price: 1899,
        category: "deals",
        emoji: "🎉",
        badge: "Hot"
    },
    {
        id: 4,
        name: "Couple Combo",
        description: "2 Zinger Burgers + Large Fries + 2 Drinks",
        price: 999,
        category: "deals",
        emoji: "💑",
        badge: null
    },
    {
        id: 5,
        name: "Student Meal",
        description: "Crispy Burger + Small Fries + Drink",
        price: 399,
        category: "deals",
        emoji: "🎓",
        badge: "Budget"
    },
    {
        id: 6,
        name: "Pizza Party Deal",
        description: "2 Medium Pizzas + Garlic Bread + 1.5L Drink",
        price: 2499,
        category: "deals",
        emoji: "🍕",
        badge: null
    },
    {
        id: 7,
        name: "Midnight Munch",
        description: "Any Burger + Wings + Fries + Drink (After 10PM)",
        price: 799,
        category: "deals",
        emoji: "🌙",
        badge: "Special"
    },
    {
        id: 8,
        name: "Wings Mania",
        description: "12pc Wings + 2 Sauces + Large Fries",
        price: 899,
        category: "deals",
        emoji: "🔥",
        badge: null
    },

    // ===== BURGERS (10 items) =====
    {
        id: 9,
        name: "Zinger Burger",
        description: "Crispy chicken fillet with spicy mayo and lettuce",
        price: 350,
        category: "burgers",
        emoji: "🍔",
        badge: "Bestseller"
    },
    {
        id: 10,
        name: "Mighty Zinger",
        description: "Double zinger patty with cheese and jalapeños",
        price: 550,
        category: "burgers",
        emoji: "🍔",
        badge: "Popular"
    },
    {
        id: 11,
        name: "Beef Burger",
        description: "Juicy beef patty with special sauce and veggies",
        price: 400,
        category: "burgers",
        emoji: "🍔",
        badge: null
    },
    {
        id: 12,
        name: "Double Beef Burger",
        description: "Two beef patties with double cheese",
        price: 650,
        category: "burgers",
        emoji: "🍔",
        badge: null
    },
    {
        id: 13,
        name: "Chicken Cheese Burger",
        description: "Grilled chicken with melted cheddar",
        price: 380,
        category: "burgers",
        emoji: "🍔",
        badge: null
    },
    {
        id: 14,
        name: "Crispy Burger",
        description: "Classic crispy chicken burger",
        price: 280,
        category: "burgers",
        emoji: "🍔",
        badge: "Budget"
    },
    {
        id: 15,
        name: "Spicy Crunch Burger",
        description: "Extra spicy chicken with crunchy coating",
        price: 420,
        category: "burgers",
        emoji: "🌶️",
        badge: "Spicy"
    },
    {
        id: 16,
        name: "BBQ Burger",
        description: "Smoky BBQ sauce with crispy chicken",
        price: 390,
        category: "burgers",
        emoji: "🍔",
        badge: null
    },
    {
        id: 17,
        name: "Mushroom Swiss Burger",
        description: "Sautéed mushrooms with Swiss cheese",
        price: 480,
        category: "burgers",
        emoji: "🍄",
        badge: null
    },
    {
        id: 18,
        name: "Tower Burger",
        description: "Triple layer burger with hashbrown",
        price: 699,
        category: "burgers",
        emoji: "🏰",
        badge: "New"
    },

    // ===== CHICKEN (8 items) =====
    {
        id: 19,
        name: "Chicken Broast (2pc)",
        description: "Crispy fried chicken pieces",
        price: 350,
        category: "chicken",
        emoji: "🍗",
        badge: null
    },
    {
        id: 20,
        name: "Chicken Broast (4pc)",
        description: "Crispy fried chicken pieces",
        price: 650,
        category: "chicken",
        emoji: "🍗",
        badge: "Popular"
    },
    {
        id: 21,
        name: "Chicken Broast (8pc)",
        description: "Family pack crispy fried chicken",
        price: 1199,
        category: "chicken",
        emoji: "🍗",
        badge: null
    },
    {
        id: 22,
        name: "Hot Wings (6pc)",
        description: "Spicy buffalo wings with dip",
        price: 399,
        category: "chicken",
        emoji: "🔥",
        badge: null
    },
    {
        id: 23,
        name: "Hot Wings (12pc)",
        description: "Party pack spicy buffalo wings",
        price: 699,
        category: "chicken",
        emoji: "🔥",
        badge: null
    },
    {
        id: 24,
        name: "Chicken Strips (5pc)",
        description: "Tender chicken strips with sauce",
        price: 450,
        category: "chicken",
        emoji: "🍗",
        badge: null
    },
    {
        id: 25,
        name: "Popcorn Chicken",
        description: "Bite-sized crispy chicken nuggets",
        price: 350,
        category: "chicken",
        emoji: "🍿",
        badge: "Kids Fav"
    },
    {
        id: 26,
        name: "Grilled Chicken",
        description: "Marinated grilled chicken with herbs",
        price: 550,
        category: "chicken",
        emoji: "🍗",
        badge: "Healthy"
    },

    // ===== PIZZA (6 items) =====
    {
        id: 27,
        name: "Chicken Pizza (Small)",
        description: "Classic chicken pizza with veggies",
        price: 700,
        category: "pizza",
        emoji: "🍕",
        badge: null
    },
    {
        id: 28,
        name: "Chicken Pizza (Medium)",
        description: "Classic chicken pizza with veggies",
        price: 1200,
        category: "pizza",
        emoji: "🍕",
        badge: "Popular"
    },
    {
        id: 29,
        name: "Chicken Pizza (Large)",
        description: "Classic chicken pizza with veggies",
        price: 1600,
        category: "pizza",
        emoji: "🍕",
        badge: null
    },
    {
        id: 30,
        name: "BBQ Chicken Pizza",
        description: "Smoky BBQ chicken with onions",
        price: 1350,
        category: "pizza",
        emoji: "🍕",
        badge: null
    },
    {
        id: 31,
        name: "Tikka Pizza",
        description: "Desi Tikka chicken with green chilies",
        price: 1400,
        category: "pizza",
        emoji: "🍕",
        badge: "Desi"
    },
    {
        id: 32,
        name: "Supreme Pizza",
        description: "Loaded with chicken, beef, and veggies",
        price: 1599,
        category: "pizza",
        emoji: "🍕",
        badge: "Premium"
    },

    // ===== WRAPS (5 items) =====
    {
        id: 33,
        name: "Chicken Wrap",
        description: "Grilled chicken in tortilla with veggies",
        price: 350,
        category: "wraps",
        emoji: "🌯",
        badge: null
    },
    {
        id: 34,
        name: "Zinger Wrap",
        description: "Crispy zinger strips wrapped in tortilla",
        price: 399,
        category: "wraps",
        emoji: "🌯",
        badge: "Popular"
    },
    {
        id: 35,
        name: "BBQ Wrap",
        description: "BBQ chicken with coleslaw in wrap",
        price: 380,
        category: "wraps",
        emoji: "🌯",
        badge: null
    },
    {
        id: 36,
        name: "Spicy Burrito",
        description: "Loaded burrito with rice, beans, and chicken",
        price: 449,
        category: "wraps",
        emoji: "🌯",
        badge: "New"
    },
    {
        id: 37,
        name: "Paratha Roll",
        description: "Desi paratha roll with seekh kebab",
        price: 320,
        category: "wraps",
        emoji: "🥙",
        badge: "Desi"
    },

    // ===== RICE (4 items) =====
    {
        id: 38,
        name: "Chicken Biryani",
        description: "Aromatic rice with spiced chicken",
        price: 450,
        category: "rice",
        emoji: "🍚",
        badge: "Desi Fav"
    },
    {
        id: 39,
        name: "Fried Rice",
        description: "Chinese style fried rice with chicken",
        price: 380,
        category: "rice",
        emoji: "🍚",
        badge: null
    },
    {
        id: 40,
        name: "Rice Bowl",
        description: "Steamed rice with crispy chicken and sauce",
        price: 420,
        category: "rice",
        emoji: "🍚",
        badge: null
    },
    {
        id: 41,
        name: "Loaded Rice",
        description: "Rice with broast pieces and gravy",
        price: 550,
        category: "rice",
        emoji: "🍚",
        badge: null
    },

    // ===== SIDES (6 items) =====
    {
        id: 42,
        name: "French Fries (Regular)",
        description: "Crispy golden fries",
        price: 200,
        category: "sides",
        emoji: "🍟",
        badge: null
    },
    {
        id: 43,
        name: "French Fries (Large)",
        description: "Extra large portion of crispy fries",
        price: 320,
        category: "sides",
        emoji: "🍟",
        badge: null
    },
    {
        id: 44,
        name: "Loaded Fries",
        description: "Fries with cheese, jalapeños, and sauce",
        price: 399,
        category: "sides",
        emoji: "🍟",
        badge: "Popular"
    },
    {
        id: 45,
        name: "Coleslaw",
        description: "Fresh creamy coleslaw",
        price: 120,
        category: "sides",
        emoji: "🥗",
        badge: null
    },
    {
        id: 46,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter",
        price: 180,
        category: "sides",
        emoji: "🍞",
        badge: null
    },
    {
        id: 47,
        name: "Cheese Sticks",
        description: "Crispy mozzarella sticks with dip",
        price: 350,
        category: "sides",
        emoji: "🧀",
        badge: null
    },

    // ===== DRINKS (5 items) =====
    {
        id: 48,
        name: "Soft Drink (Can)",
        description: "Pepsi, 7Up, or Mirinda",
        price: 80,
        category: "drinks",
        emoji: "🥤",
        badge: null
    },
    {
        id: 49,
        name: "Soft Drink (500ml)",
        description: "Pepsi, 7Up, or Mirinda",
        price: 120,
        category: "drinks",
        emoji: "🥤",
        badge: null
    },
    {
        id: 50,
        name: "Soft Drink (1.5L)",
        description: "Pepsi, 7Up, or Mirinda",
        price: 200,
        category: "drinks",
        emoji: "🥤",
        badge: null
    },
    {
        id: 51,
        name: "Mineral Water",
        description: "500ml bottle",
        price: 50,
        category: "drinks",
        emoji: "💧",
        badge: null
    },
    {
        id: 52,
        name: "Fresh Juice",
        description: "Orange, Apple, or Mango",
        price: 180,
        category: "drinks",
        emoji: "🧃",
        badge: null
    },

    // ===== DESSERTS (4 items) =====
    {
        id: 53,
        name: "Chocolate Brownie",
        description: "Warm brownie with chocolate sauce",
        price: 250,
        category: "desserts",
        emoji: "🍫",
        badge: null
    },
    {
        id: 54,
        name: "Ice Cream Sundae",
        description: "Vanilla ice cream with toppings",
        price: 280,
        category: "desserts",
        emoji: "🍨",
        badge: "Popular"
    },
    {
        id: 55,
        name: "Molten Lava Cake",
        description: "Chocolate cake with gooey center",
        price: 350,
        category: "desserts",
        emoji: "🎂",
        badge: "Premium"
    },
    {
        id: 56,
        name: "Gulab Jamun (2pc)",
        description: "Traditional sweet dumplings",
        price: 150,
        category: "desserts",
        emoji: "🍩",
        badge: "Desi"
    }
];

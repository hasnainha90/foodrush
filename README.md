# 🍔 FoodRush — React Native Expo Food Ordering App

A 4-screen mobile food ordering app with Firebase Firestore integration.

---

## 📁 Project Structure

```
FoodRush/
├── App.js                          ← Root component
├── index.js                        ← Expo entry point
├── app.json                        ← Expo config
├── package.json
├── babel.config.js
└── src/
    ├── firebase.js                 ← 🔥 Firebase config (edit this!)
    ├── data/
    │   └── menu.js                 ← Menu items, colors, helpers
    ├── context/
    │   └── CartContext.js          ← Global cart state
    ├── components/
    │   └── FoodCard.js             ← Reusable food card
    ├── navigation/
    │   └── AppNavigator.js         ← Tab + Stack navigation
    └── screens/
        ├── HomeScreen.js           ← Menu with category filter
        ├── SearchScreen.js         ← Live search (⭐ unique feature)
        ├── CartScreen.js           ← Cart with qty controls
        └── CheckoutScreen.js       ← Checkout form + Firebase save
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd FoodRush
npm install
```

### 2. Configure Firebase 🔥
Edit `src/firebase.js` and replace the config with your own:

```js
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};
```

**Get your config:**
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a project → Add Web App
3. Copy the `firebaseConfig` object
4. Enable **Firestore Database** (test mode is fine)

### 3. Run the app
```bash
# Start Expo
npx expo start

# Scan QR code with Expo Go app (iOS/Android)
# Or press 'a' for Android emulator, 'i' for iOS simulator
```

---

## 📱 Screens

| Screen | Feature |
|--------|---------|
| 🏠 **Home** | 12 menu items in 2-col grid, category filter pills |
| 🔍 **Search** ⭐ | Live search by name/category/desc, suggestion chips |
| 🛒 **Cart** | Qty +/− controls, remove items, subtotal + delivery + tax |
| 💳 **Checkout** | Form validation, 3 payment options, saves to Firestore |

---

## 🗄️ Firebase Data Structure

Orders are saved to `orders` collection:
```json
{
  "customer": {
    "name": "John Doe",
    "phone": "+1 555 000 0000",
    "address": "123 Main St",
    "note": "Leave at door"
  },
  "items": [
    { "id": 1, "name": "Crispy Chicken Burger", "qty": 2, "price": 12.99 }
  ],
  "payment": "card",
  "subtotal": 25.98,
  "delivery": 2.99,
  "tax": 2.08,
  "total": 31.05,
  "status": "confirmed",
  "createdAt": "<Firestore Timestamp>"
}
```

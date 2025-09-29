# MiniMart E-commerce Project

## 📋 Project Overview
MiniMart is a responsive Arabic e-commerce web application built with vanilla JavaScript, HTML, and CSS. The application features product browsing, favorites management, shopping cart functionality, and a complete checkout process.

## 🚀 Features

- **Responsive Design**: Works on desktop and mobile devices
- **Product Browsing**: View products with images, titles, and prices
- **Search Functionality**: Search products by title or description
- **Category Navigation**: Browse products by categories
- **Favorites Management**: Add/remove products from favorites
- **Shopping Cart**: Add products to cart with quantity management
- **Checkout Process**: Complete order with customer information
- **Local Storage**: Persist cart and favorites data between sessions
- **RTL Support**: Full Arabic language support with right-to-left layout

## 🛠️ Installation & Setup

### Prerequisites
- Node.js installed on your system
- JSON Server package

### Step-by-Step Installation

1. **Clone or download the project files**
   ```bash
   # If using git
   git clone <repository-url>
   cd MiniMart
   ```

2. **Install JSON Server globally**
   ```bash
   npm install -g json-server
   ```

3. **Start JSON Server on port 3000**
   ```bash
   json-server --watch db.json --port 3000
   ```

4. **Open the application**
   - Open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js http-server
     npx http-server
     ```

5. **Access the application**
   - Navigate to `http://localhost:8000` (or your chosen port)
   - The application should load with sample data from the JSON server

## 📁 Project Structure

```MiniMart
├── index.html              # Main HTML file
├── script.js              # Main JavaScript application logic
├── db.json                # JSON database file
CSS files:
├── index.css          # Main styles
├── styles.css         # Additional styles
├── header.css         # Header component styles
├── navigation.css     # Navigation styles
├── productcards.css   # Product card styles
├── favorites.css      # Favorites page styles
└── cart.css           # Cart page styles
└── README.md              # This file
```

## 🗃️ JSON Server Data Structure

The application expects the following endpoints from the JSON server:

- `GET /HomePageTaps` - Navigation categories
- `GET /HomePageCourses` - Main product listings
- Other category endpoints as defined in navigation
  - /HomePageTaps
  - /HomePageCourses
  - /WebDev
  - /javaScript
  - /Excel
  - /draw
  - /dataScience
  - /aWS
  - /python
  - /course

## 🎯 Usage

1. **Browse Products**: View products on the home page
2. **Search**: Use the search bar to find specific products
3. **Navigate Categories**: Click on category links in the navigation
4. **Add to Favorites**: Click the heart icon on any product
5. **Add to Cart**: Click "Add to Cart" button on products
6. **View Cart**: Click the cart icon in the header
7. **Checkout**: Complete the purchase process with your information

## 🔧 Key JavaScript Functions

- `init()` - Initialize the application
- `loadCategories()` - Load navigation categories
- `loadProducts()` - Fetch products from API
- `renderProducts()` - Display products in grid
- `addToCart()` - Add product to shopping cart
- `toggleFavorite()` - Add/remove from favorites
- `renderCart()` - Display cart contents
- `handleCheckout()` - Process order completion

## 📱 Responsive Design

The application includes:
- Mobile-friendly navigation with hamburger menu
- Responsive product grid
- Adaptive layout for different screen sizes

## 💾 Data Persistence

- Favorites and cart data are saved to browser's localStorage
- Data persists between browser sessions

## 🎨 Styling Features

- CSS variables for consistent theming
- Smooth transitions and animations
- Arabic font support
- RTL layout compatibility
- Modern UI components

## 🐛 Troubleshooting

**Common Issues:**

1. **JSON Server not starting**
   - Ensure port 3000 is available
   - Check that db.json file exists

2. **Products not loading**
   - Verify JSON server is running
   - Check browser console for errors

3. **Layout issues**
   - Ensure all CSS files are loaded
   - Check for RTL compatibility in browser

## 👨‍💻 Developer

- **Name**: عبدالفتاح حمدي (Abdelfattah Hamdi)
- **Project**: MiniMart E-commerce Platform

## 📄 License

All rights reserved © 2025 Abdelfattah hamdi

---
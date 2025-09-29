// nav bar
const header = document.querySelector("header");


const burgerBtn = document.getElementById("burger-btn");
const headerActions = document.getElementById("header-actions");

burgerBtn.addEventListener("click", () => {
  headerActions.classList.toggle("show");
  const icon = burgerBtn.querySelector("i");
  if (headerActions.classList.contains("show")) {
    icon.classList.replace("fa-bars", "fa-times");
  } else {
    icon.classList.replace("fa-times", "fa-bars");
  }
});


// App State
let state = {
  products: [],
  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
  cart: JSON.parse(localStorage.getItem("cart")) || [],
  currentPage: localStorage.getItem("cart") || "home",
  currentCategory:  "HomePageCourses",
  searchQuery: "",
  categories : []
};

// DOM Elements
const elements = {
  // Pages
  pages: document.querySelectorAll(".page"),

  // Navigation
  navItems: document.querySelectorAll(".nav-item"),
  navList: document.querySelector(".nav-list") ,

  // Header actions
  favoritesBtn: document.getElementById("favorites-btn"),
  cartBtn: document.getElementById("cart-btn"),
  logo : document.querySelector(".logo"),

  // Counters
  favCount: document.querySelector(".fav-count"),
  cartCount: document.querySelector(".cart-count"),

  // Product grid
  productsGrid: document.getElementById("products-grid"),
  productsLoading: document.getElementById("products-loading"),

  // Favorites
  favoriteItems: document.getElementById("favorite-items"),
  favoritesEmpty: document.getElementById("favorites-empty"),

  // Cart
  cartItems: document.getElementById("cart-items"),
  cartEmpty: document.getElementById("cart-empty"),
  cartSummary: document.getElementById("cart-summary"),
  subtotal: document.getElementById("subtotal"),
  tax: document.getElementById("tax"),
  total: document.getElementById("total"),
  checkoutBtn: document.getElementById("checkout-btn"),

  // Checkout
  checkoutPage: document.getElementById("checkout"),
  checkoutItems: document.getElementById("checkout-items"),
  checkoutTotal: document.getElementById("checkout-total"),
  checkoutForm: document.getElementById("checkout-form"),
  orderSuccess: document.getElementById("order-success"),
  continueShopping: document.getElementById("continue-shopping"),

  // Search
  searchInput: document.getElementById("search-input"),
  searchForm: document.querySelector(".search-bar"),
};
function init() {
  loadCategories()
  loadProducts()
  navigateToPage("home")
}
async function  renderCategories() {
  elements.navList.innerHTML = state.categories.map((ele) => `
        <li class="nav-item ${state.currentCategory === ele.link ? "active" : ""} " data-page="${ele.link}">${ele.name}</li>
  `).join("")



  const navItems = document.querySelectorAll(".nav-item")

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const page = item.getAttribute("data-page");
      console.log(page)
      state.currentCategory = page 
      init()
      renderFavorites()
      renderCart()
    });
  });


}
async function loadCategories() {
  const response = await fetch("http://localhost:3000/HomePageTaps")
  const data = await response.json()
  state.categories = data 

  renderCategories()



}
loadCategories()

// Load products (simulating API call)
async function loadProducts(category) {
  // console.log(state.currentCategory)
  const url = `http://localhost:3000/${state.currentCategory}`
  elements.productsLoading.style.display = "flex";
  const response = await fetch(url)
  const data = await response.json()
  // console.log(data)
  if(data.courses) {

    state.products = data.courses;
  }else {
    state.products = data;

  }
  elements.productsLoading.style.display = "none";
  renderProducts();

  // renderFavorites();
  // renderCart();
  updateCounters();

   setupEventListeners();

}

// Set up event listeners
function setupEventListeners() {

  // Header actions
  elements.favoritesBtn.addEventListener("click", () =>
    navigateToPage("favorites")
  );
  elements.cartBtn.addEventListener("click", () => navigateToPage("cart"));
  elements.logo.addEventListener("click", () => navigateToPage("home"));

  // Search
  elements.searchInput.addEventListener("input", (e) => {
    e.preventDefault()
    state.searchQuery = e.target.value;
    renderProducts();
  });
  // Search
  elements.searchForm.addEventListener("submit", (e) => {
    e.preventDefault()
    console.log(elements.searchInput)
    state.searchQuery = elements.searchInput.value;
    renderProducts();
  });

  // Checkout
  elements.checkoutBtn.addEventListener("click", () =>
    navigateToPage("checkout")
  );
  elements.checkoutForm.addEventListener("submit", handleCheckout);
  elements.continueShopping.addEventListener("click", () =>
    navigateToPage("home")
  );
}

// Navigate to page
function navigateToPage(page) {
  // Hide all pages
  elements.pages.forEach((p) => p.classList.remove("active"));
  // console.log("page" , state.currentPage)
  // Show target page
  document.getElementById(page).classList.add("active");
  state.currentPage = page;
  // Update page content
  if (page === "favorites") {
    renderFavorites();
  } else if (page === "cart") {
    renderCart();
  } else if (page === "checkout") {
    renderCheckout();
  } else if (page !== "HomePageCourses") {
    // state.currentCategory = page;
    renderProducts();
  } else {
    state.currentCategory = "HomePageCourses";
    renderProducts();
  }
}


// Render products
function renderProducts() {
  // console.log("length" , state.products.length)
  if (!state.products.length) return;

  // Filter products based on category and search query
  let filteredProducts = state.products;
  console.log(state.searchQuery)
  if (state.searchQuery) {
    const query = state.searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(query) || product.headline.toLowerCase().includes(query) 
    );
  }

  // Generate product cards
  elements.productsGrid.innerHTML = filteredProducts
    .map(
      (product) => `
                <div class="product-card" data-id="${product.id}">
                    <img src="${product.image}" alt="${
        product.title
      }" class="product-image">
                    <div class="product-info">
                        <h3 class="product-title">${product.title}</h3>
                        <span class="product-category">${getCategoryName(
                          product.category
                        )}</span>
                        <div class="product-price">${formatPrice(
                          product.price
                        )} ج</div>
                        <div class="product-actions">
                            <button class="btn btn-primary add-to-cart">
                                <i class="fas fa-shopping-cart"></i> أضف إلى السلة
                            </button>
                            <button class="favorite-btn ${
                              state.favorites.find(item => Number(item.id) === Number(product.id))
                                ? "active"
                                : ""
                            }">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `
    )
    .join("");

  // Add event listeners to product cards
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".product-card").getAttribute("data-id")
      );
      addToCart(courseId);
    });
  });

  document.querySelectorAll(".favorite-btn").forEach((button) => {

    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".product-card").getAttribute("data-id")
      );
      
      toggleFavorite(courseId);

      e.target.closest(".favorite-btn").classList.toggle("active");
    });
  });
}

// Render favorites
function renderFavorites() {
  if (state.favorites.length === 0) {
    elements.favoriteItems.style.display = "none";
    elements.favoritesEmpty.style.display = "block";
    return;
  }

  elements.favoriteItems.style.display = "grid";
  elements.favoritesEmpty.style.display = "none";

  // Get favorite products
  const favoriteProducts = state.favorites
  // console.log(favoriteProducts)

  // Generate favorite items
  elements.favoriteItems.innerHTML = favoriteProducts
    .map(
      (product) => `
                <div class="favorite-item" data-id="${product.id}">
                    <img src="${product.image}" alt="${
        product.title
      }" class="favorite-item-image">
                    <div class="favorite-item-details">
                        <h3 class="favorite-item-title">${product.title}</h3>
                        <div class="favorite-item-price">${formatPrice(
                          product.price
                        )} ج</div>
                        <div class="product-actions">
                            <button class="btn btn-primary add-to-cart">
                                <i class="fas fa-shopping-cart"></i> أضف إلى السلة
                            </button>
                            <button class="btn btn-secondary remove-favorite">
                                <i class="fas fa-trash"></i> إزالة
                            </button>
                        </div>
                    </div>
                </div>
            `
    )
    .join("");

  // Add event listeners
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".favorite-item").getAttribute("data-id")
      );
      addToCart(courseId);
    });
  });

  document.querySelectorAll(".remove-favorite").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".favorite-item").getAttribute("data-id")
      );
      toggleFavorite(courseId);
      renderFavorites();
      updateCounters();
    });
  });

}

// Render cart
function renderCart() {
  if (state.cart.length === 0) {
    elements.cartItems.style.display = "none";
    elements.cartEmpty.style.display = "block";
    elements.cartSummary.style.display = "none";
    return;
  }

  elements.cartItems.style.display = "flex";
  elements.cartEmpty.style.display = "none";
  elements.cartSummary.style.display = "block";

  // Generate cart items
  elements.cartItems.innerHTML = state.cart
    .map((product) => {
      return `
                    <div class="cart-item" data-id="${product.id}">
                        <img src="${product.image}" alt="${
        product.title
      }" class="cart-item-image">
                        <div class="cart-item-details">
                            <h3 class="cart-item-title">${product.title}</h3>
                            <div class="cart-item-price">${formatPrice(
                              product.price
                            )} ج</div>
                            <div class="quantity-controls">
                                <button class="quantity-btn decrease-quantity">-</button>
                                <span class="quantity">${product.quantity}</span>
                                <button class="quantity-btn increase-quantity">+</button>
                                <button class="btn btn-secondary remove-from-cart">
                                    <i class="fas fa-trash"></i> إزالة
                                </button>
                            </div>
                        </div>
                    </div>
                `;
    })
    .join("");

  // Calculate totals
// console.log(state.cart)
// console.log(state.products)
  const subtotal = state.cart.reduce((sum, product) => {
  
   
    return sum + (product?.price || 0) * product.quantity;
  }, 0);

  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  // Update summary
  elements.subtotal.textContent = formatPrice(subtotal) + " ج";
  elements.tax.textContent = formatPrice(tax) + " ج";
  elements.total.textContent = formatPrice(total) + " ج";

  // Add event listeners
  document.querySelectorAll(".increase-quantity").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".cart-item").getAttribute("data-id")
      );
      updateCartQuantity(courseId, 1);
    });
  });

  document.querySelectorAll(".decrease-quantity").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".cart-item").getAttribute("data-id")
      );
      updateCartQuantity(courseId, -1);
    });
  });

  document.querySelectorAll(".remove-from-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const courseId = parseInt(
        e.target.closest(".cart-item").getAttribute("data-id")
      );
      removeFromCart(courseId);
    });
  });
}

// Render checkout
function renderCheckout() {
  if (state.cart.length === 0) {
    navigateToPage("cart");
    return;
  }

  // Generate checkout items
  elements.checkoutItems.innerHTML = state.cart
    .map((product) => {
      return `
                    <div class="summary-row">
                        <span>${product.title} (${product.quantity})</span>
                        <span>${formatPrice(
                          product.price * product.quantity
                        )} ج</span>
                    </div>
                `;
    })
    .join("");

  // Calculate total
  const total =
    state.cart.reduce((sum, item) => {
      const product = state.products.find((p) => p.id === item.id);
      return sum + (product?.price  || 0)* item.quantity;
    }, 0) * 1.15; // Including tax

  elements.checkoutTotal.textContent = formatPrice(total) + " ج";
}

// Handle checkout form submission
function handleCheckout(e) {
  e.preventDefault();

  // Basic form validation
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;

  let isValid = true;

  if (!name) {
    document.getElementById("name-error").style.display = "block";
    isValid = false;
  } else {
    document.getElementById("name-error").style.display = "none";
  }

  if (!email || !isValidEmail(email)) {
    document.getElementById("email-error").style.display = "block";
    isValid = false;
  } else {
    document.getElementById("email-error").style.display = "none";
  }

  if (!address) {
    document.getElementById("address-error").style.display = "block";
    isValid = false;
  } else {
    document.getElementById("address-error").style.display = "none";
  }

  if (!isValid) return;

   elements.checkoutForm.style.display = "none";
    elements.orderSuccess.style.display = "block";

    // Clear cart
    state.cart = [];
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCounters();

}

// Add to cart
function addToCart(courseId) {

  const courseData = state.products.find(item => Number(item.id) === Number(courseId))

  const existingItem = state.cart.find((item) => Number(item.id) === courseId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...courseData ,  quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(state.cart));
  updateCounters();

  // Show notification
  showNotification("تمت إضافة المنتج إلى عربة التسوق");
}

// Remove from cart
function removeFromCart(courseId) {
  state.cart = state.cart.filter((item) => Number(item.id) !== courseId);
  localStorage.setItem("cart", JSON.stringify(state.cart));
  renderCart();
  updateCounters();
}

// Update cart quantity
function updateCartQuantity(courseId, change) {
  console.log(courseId)
  const item = state.cart.find((item) => Number(item.id) === Number(courseId));
  if (item) {
    item.quantity += change;

    if (item.quantity <= 0) {
      removeFromCart(courseId);
    } else {
      localStorage.setItem("cart", JSON.stringify(state.cart));
      renderCart();
      updateCounters();
    }
  }
}

// Toggle favorite
function toggleFavorite(courseId) {

  const courseItem = state.products.find((item) => Number(item.id) === courseId)
  if(! courseItem)  {
    showNotification("Error happen")
    return
  }
  console.log(courseItem)
  if (state.favorites?.find((item) => Number(item.id) == courseId)) {
    state.favorites = state.favorites.filter((item) => Number(item.id) !== Number(courseId));
  } else {
    state.favorites.push(courseItem);
  }

  localStorage.setItem("favorites", JSON.stringify(state.favorites));
  updateCounters();
}

// Update counters
function updateCounters() {
  elements.favCount.textContent = state.favorites.length;
  elements.cartCount.textContent = state.cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
}

// Show notification
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: var(--success-color);
                color: white;
                padding: 15px 20px;
                border-radius: 5px;
                box-shadow: var(--shadow);
                z-index: 1000;
                transition: var(--transition);
                transform: translateY(100px);
                opacity: 0;
            `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateY(0)";
    notification.style.opacity = "1";
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateY(100px)";
    notification.style.opacity = "0";

    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Utility functions
function formatPrice(price) {
  return price.toFixed(2);
}

function getCategoryName(category) {
  console.log(state)
  return state.currentCategory
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);

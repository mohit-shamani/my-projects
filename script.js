// sample product data
const products = [
  {id: 1, name: "Premium Wireless Headphones", price: 1499, category: "Electronics", rating: 4.5, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23f0f0f0' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3EHeadphones%3C/text%3E%3C/svg%3E"},
      {id: 2, name: "Laptop Backpack", price: 899, category: "Accessories", rating: 4.2, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23e8f4f8' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3EBackpack%3C/text%3E%3C/svg%3E"},
      {id: 3, name: "Gaming Laptop 16GB RAM", price: 54999, category: "Electronics", rating: 4.8, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23f8e8e8' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3ELaptop%3C/text%3E%3C/svg%3E"},
      {id: 4, name: "Smart Watch Series 7", price: 3499, category: "Electronics", rating: 4.6, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23e8f8e8' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3ESmart Watch%3C/text%3E%3C/svg%3E"},
      {id: 5, name: "Running Shoes", price: 2499, category: "Fashion", rating: 4.3, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23fff4e8' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3EShoes%3C/text%3E%3C/svg%3E"},
      {id: 6, name: "Bluetooth Speaker", price: 1999, category: "Electronics", rating: 4.4, img: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='250' height='200'%3E%3Crect fill='%23f4e8f8' width='250' height='200'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23666' font-size='16'%3ESpeaker%3C/text%3E%3C/svg%3E"},
];

let cart = [];
let wishlist = [];
let filteredProducts = [...products];
let selectedCategory = 'ALL';
let maxPrice = 2000;
let sortBy = 'relevance';
let searchQuery = '';

//Initialize
function init() {
  renderCategories();
  filterAndRender();
  setEventListeners();
}

function renderCategories(){
  const cats = ['ALL', ...new Set (products.map(p => p.category))];
  const html = cats.map(cat =>
    `<div class="category-item ${cat === selectedCategory ? 'active' : ''}" data-cat="${cat}">${cat}</div>`
  ).join('');
  document.getElementById('CategoryList').innerHTML = html;
}

function filterAndRender() {
  filteredProducts = products.filter(p =>{
    const matchCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchPrice = p.price <= maxPrice;
    const matchSearch = !searchQuery || 
     p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchPrice && matchSearch;
  });

  // sort
  if (sortBy === 'price-asc') filteredProducts.sort((a,b)=> a.price - b.price);
  if (sortBy === 'price-desc') filteredProducts.sort((a,b)=> b.price - a.price);
  if (sortBy === 'rating') filteredProducts.sort((a,b) => b.rating - a.rating);

  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  document.getElementById('resultsText').textContent = `Showing ${filteredProducts.length} products`;
  
  grid.innerHTML = filteredProducts.map(p => `
    <div class = "product-card">
      <img class="product-img" src="${p.img}" alt="${p.name}"/>
          <div class="product-title">${p.name}</div>
          <div class="product-rating">★ ${p.rating} / 5</div>
          <div class="product-price">₹${p.price.toLocaleString()}</div>
          <div class="product-actions">
            <button class="btn primary" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="btn secondary" onclick="toggleWishlist(${p.id})">♡</button>
          </div>
        </div>
    `).join('');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push ({...product, qty: 1});
  }
  updateCartUI();
}

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
  } else{
    wishlist.push(id);
  }
  document.getElementById('wishCount').textContent = wishlist.length;
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.reduce((sum, c) => sum + c.qty, 0);
  
  const itemsHTML = cart.map(c =>`
    <div class="cart-item">
          <img src="${c.img}" alt="${c.name}"/>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:600">${c.name}</div>
            <div style="color:var(--muted);font-size:13px">Qty: ${c.qty}</div>
          </div>
          <div style="font-weight:700">₹${(c.price * c.qty).toLocaleString()}</div>
        </div>
    `).join('');

    document.getElementById('cartItems').innerHTML = itemsHtml || '<p style="color:var(--muted);text-align:center;padding:40px">Your cart is empty</p>';
      
      const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
      document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString()}`;
}

function setEventListeners() {
  document.getElementById('CategoryList').addEventListener('click', e =>{
    if (e.target.classList.contains('category-item')) {
      selectedCategory = e.target.dataset.cat;
      renderCategories();
      filterAndRender();
    }
  });

  document.getElementById('priceRange').addEventListener('input', e => {
        maxPrice = parseInt(e.target.value);
        document.getElementById('priceVal').textContent = maxPrice;
        filterAndRender();
      });

      document.getElementById('sortSelect').addEventListener('change', e => {
        sortBy = e.target.value;
        filterAndRender();
      });

      document.getElementById('searchBtn').addEventListener('click', () => {
        searchQuery = document.getElementById('searchInput').value;
        filterAndRender();
      });

      document.getElementById('searchInput').addEventListener('keypress', e => {
        if (e.key === 'Enter') {
          searchQuery = e.target.value;
          filterAndRender();
        }
      });

      document.getElementById('cartBtn').addEventListener('click', () => {
        document.getElementById('cartDrawer').style.display = 'block';
      });

      document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartDrawer').style.display = 'none';
      });

      document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length > 0) {
          alert('Checkout functionality - Total: ₹' + cart.reduce((sum, c) => sum + c.price * c.qty, 0).toLocaleString());
        }
      });
}

// start the app
init();
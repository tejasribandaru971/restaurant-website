// ===== AUTH GUARD =====
const loggedIn = JSON.parse(localStorage.getItem('sc_loggedIn'));
if (!loggedIn) { window.location.href = 'index.html'; }

// Set user info in navbar
document.getElementById('user-name-nav').textContent = loggedIn.name.split(' ')[0];
document.getElementById('user-avatar').textContent = loggedIn.name[0].toUpperCase();
document.getElementById('profile-email-display').textContent = loggedIn.email;

// ===== CART STATE =====
let cart = [];

// ===== DEALS DATA =====
const deals = [
  { name: 'Chicken Biryani', discount: '30% OFF', ingredients: 'Basmati rice, chicken, saffron, spices', bg: '#8B4513', emoji: '🍗' },
  { name: 'Masala Dosa', discount: '20% OFF', ingredients: 'Rice batter, potato masala, coconut chutney', bg: '#D2691E', emoji: '🫓' },
  { name: 'Pani Puri', discount: '25% OFF', ingredients: 'Semolina puri, tamarind water, chickpeas', bg: '#228B22', emoji: '🫙' },
  { name: 'Fish Fry', discount: '15% OFF', ingredients: 'Fresh fish, turmeric, chilli, curry leaves', bg: '#2E4A6B', emoji: '🐟' },
  { name: 'Mutton Biryani', discount: '35% OFF', ingredients: 'Basmati rice, mutton, fried onions, mint', bg: '#5C2B00', emoji: '🍖' },
  { name: 'Gulab Jamun', discount: '40% OFF', ingredients: 'Khoya, rose water, sugar syrup', bg: '#8B0000', emoji: '🍮' },
  { name: 'Chicken 65', discount: '20% OFF', ingredients: 'Chicken, yogurt, curry leaves, red chilli', bg: '#B22222', emoji: '🍗' },
];

// ===== MENU DATA =====
const menuData = {
  breakfast: {
    label: 'Breakfast', icon: '🌅', color: '#e85d00',
    items: [
      { name: 'Idli', desc: 'Steamed rice cakes with chutney & sambar', price: 40, emoji: '🍚' },
      { name: 'Dosa', desc: 'Crispy rice crepe with coconut chutney', price: 60, emoji: '🫓' },
      { name: 'Vada', desc: 'Crispy lentil fritters, served hot', price: 35, emoji: '🍩' },
      { name: 'Poori', desc: 'Deep fried wheat bread with curry', price: 50, emoji: '🫓' },
      { name: 'Chapathi', desc: 'Soft wheat flatbread with dal', price: 45, emoji: '🫓' },
      { name: 'Katte Pongal', desc: 'Rice & lentils cooked with ghee & pepper', price: 55, emoji: '🍲' },
      { name: 'Upma', desc: 'Savory semolina with vegetables & spices', price: 40, emoji: '🥣' },
    ]
  },
  lunch: {
    label: 'Lunch', icon: '☀️', color: '#d4600a',
    subCategories: {
      'Veg Thali': [
        { name: 'Rice', desc: 'Steamed white rice', price: 30, emoji: '🍚' },
        { name: 'Sambar', desc: 'Lentil & vegetable stew', price: 40, emoji: '🍲' },
        { name: 'Rasam', desc: 'Tangy tomato pepper soup', price: 35, emoji: '🥣' },
        { name: 'Pappu (Dal)', desc: 'Yellow lentil preparation', price: 45, emoji: '🥘' },
        { name: 'Fry (Veg)', desc: 'Stir fried seasonal vegetables', price: 50, emoji: '🥦' },
        { name: 'Pacchadi', desc: 'Traditional Telugu pickle/chutney', price: 30, emoji: '🫙' },
        { name: 'Curd', desc: 'Fresh homemade yogurt', price: 25, emoji: '🥛' },
      ],
      'Non-Veg': [
        { name: 'Chicken Biryani', desc: 'Fragrant rice cooked with spiced chicken', price: 180, emoji: '🍗' },
        { name: 'Mutton Biryani', desc: 'Slow-cooked mutton with basmati rice', price: 220, emoji: '🍖' },
        { name: 'Fish Fry', desc: 'Crispy spiced fish fry with rice', price: 160, emoji: '🐟' },
        { name: 'Royyalu Fry (Prawns)', desc: 'Spicy fried prawns', price: 200, emoji: '🦐' },
      ]
    }
  },
  snacks: {
    label: 'Evening Snacks', icon: '🌇', color: '#c05a00',
    items: [
      { name: 'Pakodi', desc: 'Crispy gram flour fritters with onion & chilli', price: 30, emoji: '🍘' },
      { name: 'Punugulu', desc: 'Idli batter deep fried balls', price: 35, emoji: '🟤' },
      { name: 'Bajjilu', desc: 'Batter fried banana peppers & veggies', price: 40, emoji: '🌶️' },
      { name: 'Gaarelu', desc: 'Deep fried lentil rings (medu vada)', price: 35, emoji: '🍩' },
      { name: 'Pani Puri', desc: 'Hollow puris filled with tangy flavored water', price: 30, emoji: '🫙' },
    ]
  },
  dinner: {
    label: 'Dinner', icon: '🌙', color: '#6b2d00',
    subCategories: {
      'Veg': [
        { name: 'Rice', desc: 'Steamed white rice', price: 30, emoji: '🍚' },
        { name: 'Sambar', desc: 'Lentil vegetable stew', price: 40, emoji: '🍲' },
        { name: 'Rasam', desc: 'Peppery tomato soup', price: 35, emoji: '🥣' },
        { name: 'Pappu (Dal)', desc: 'Cooked yellow lentils with seasoning', price: 45, emoji: '🥘' },
        { name: 'Fry (Veg)', desc: 'Stir fried seasonal vegetables', price: 50, emoji: '🥦' },
        { name: 'Pacchadi', desc: 'House-made chutneys & pickles', price: 30, emoji: '🫙' },
        { name: 'Curd', desc: 'Fresh homemade curd', price: 25, emoji: '🥛' },
      ],
      'Non-Veg': [
        { name: 'Chicken Biryani', desc: 'Aromatic rice & chicken', price: 190, emoji: '🍗' },
        { name: 'Mutton Biryani', desc: 'Slow-cooked mutton biryani', price: 230, emoji: '🍖' },
        { name: 'Fish Fry', desc: 'Crispy spiced fish', price: 160, emoji: '🐟' },
        { name: 'Royyalu Fry (Prawns)', desc: 'Spicy prawn fry', price: 200, emoji: '🦐' },
        { name: 'Roti', desc: 'Soft whole wheat flatbread', price: 20, emoji: '🫓' },
        { name: 'Chicken Curry', desc: 'Rich gravy chicken curry with masala', price: 170, emoji: '🍗' },
        { name: 'Mutton Curry', desc: 'Slow cooked mutton in spiced gravy', price: 210, emoji: '🍖' },
      ]
    }
  },
  starters: {
    label: 'Starters', icon: '🔥', color: '#b84500',
    items: [
      { name: 'Soup', desc: 'Hot tomato & vegetable soup', price: 60, emoji: '🍜' },
      { name: 'Chicken Lollipop', desc: 'Marinated chicken wings, crispy fried', price: 140, emoji: '🍗' },
      { name: 'Chicken 65', desc: 'Spicy deep fried chicken with curry leaves', price: 130, emoji: '🍗' },
    ]
  },
  drinks: {
    label: 'Drinks', icon: '🥤', color: '#1a6b2d',
    items: [
      { name: 'Coke', desc: '300ml chilled Coca-Cola', price: 40, emoji: '🥤' },
      { name: 'Thums Up', desc: '300ml chilled Thums Up', price: 40, emoji: '🥤' },
      { name: 'Mocktails', desc: 'Seasonal fresh fruit mocktail', price: 80, emoji: '🍹' },
    ]
  },
  desserts: {
    label: 'Desserts', icon: '🍨', color: '#8b1a6b',
    items: [
      { name: 'Ice Cream', desc: 'Vanilla, chocolate or butterscotch scoops', price: 70, emoji: '🍦' },
      { name: 'Pastries', desc: 'Fresh baked chocolate or cream pastry', price: 80, emoji: '🧁' },
    ]
  }
};

// ===== RENDER DEALS (duplicated for seamless infinite loop) =====
function renderDeals() {
  const track = document.getElementById('deals-track');
  const cardHTML = deals.map(d => `
    <div class="deal-card">
      <div class="deal-card-bg" style="background:linear-gradient(135deg, ${d.bg}, ${d.bg}99); font-size:70px; display:flex; align-items:center; justify-content:center;">${d.emoji}</div>
      <div class="deal-card-overlay"></div>
      <div class="deal-badge">${d.discount}</div>
      <div class="deal-info">
        <div class="deal-name">${d.name}</div>
        <div class="deal-ingredients">${d.ingredients}</div>
      </div>
    </div>
  `).join('');
  // Duplicate so the scroll loops seamlessly
  track.innerHTML = cardHTML + cardHTML;
}

// ===== RENDER CATEGORIES =====
function renderCategories() {
  const grid = document.getElementById('categories-grid');
  grid.innerHTML = Object.entries(menuData).map(([key, cat]) => {
    const count = cat.items ? cat.items.length
      : cat.subCategories ? Object.values(cat.subCategories).flat().length : 0;
    return `
      <div class="cat-box" id="cat-${key}" onclick="selectCategory('${key}')">
        <div class="cat-icon">${cat.icon}</div>
        <div class="cat-label">${cat.label}</div>
        <div class="cat-count">${count} items</div>
      </div>
    `;
  }).join('');
}

// ===== SELECT CATEGORY =====
let activeCategory = null;

function selectCategory(key) {
  // Clear previous active
  if (activeCategory) {
    document.getElementById('cat-' + activeCategory)?.classList.remove('active');
  }
  activeCategory = key;
  document.getElementById('cat-' + key)?.classList.add('active');

  const cat = menuData[key];
  document.getElementById('menu-section-title').textContent = cat.icon + ' ' + cat.label;

  const grid = document.getElementById('menu-grid');

  if (cat.items) {
    grid.innerHTML = cat.items.map(item => itemCard(item)).join('');
  } else if (cat.subCategories) {
    grid.innerHTML = Object.entries(cat.subCategories).map(([subName, items]) => `
      <div style="grid-column:1/-1">
        <h3 style="font-size:18px; color:#3d1500; margin-bottom:16px; padding-bottom:8px; border-bottom:2px solid #f0dcc8;">${subName}</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:16px;">
          ${items.map(item => itemCard(item)).join('')}
        </div>
      </div>
    `).join('');
  }

  // Smooth scroll to menu
  document.getElementById('menu-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function itemCard(item) {
  return `
    <div class="menu-item-card">
      <div class="menu-item-img">${item.emoji}</div>
      <div class="menu-item-body">
        <div class="menu-item-name">${item.name}</div>
        <div class="menu-item-desc">${item.desc}</div>
        <div class="menu-item-footer">
          <span class="menu-price">₹${item.price}</span>
          <button class="add-to-cart-btn" onclick='addToCart(${JSON.stringify(item)})'>+ Add</button>
        </div>
      </div>
    </div>
  `;
}

// ===== CART =====
function addToCart(item) {
  cart.push(item);
  updateCartUI();

  // Badge pop animation
  const badge = document.getElementById('cart-badge');
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  badge.textContent = cart.length;

  const itemsContainer = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    footer.style.display = 'none';
  } else {
    const total = cart.reduce((s, i) => s + i.price, 0);
    itemsContainer.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <div class="cart-item-icon">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price}</div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${i})">✕</button>
      </div>
    `).join('');
    document.getElementById('cart-total-price').textContent = '₹' + total;
    footer.style.display = 'block';
  }
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  sidebar.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
}

// ===== PROFILE MENU =====
function toggleProfileMenu() {
  document.getElementById('profile-menu').classList.toggle('hidden');
}

document.addEventListener('click', function(e) {
  const dropdown = document.querySelector('.profile-dropdown');
  if (!dropdown.contains(e.target)) {
    document.getElementById('profile-menu').classList.add('hidden');
  }
});

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem('sc_loggedIn');
  window.location.href = 'index.html';
}

// ===== INIT =====
renderDeals();
renderCategories();

const products = [
  { id: 1, name: 'Stylish Jacket', price: 59.99, image: 'https://styleunion.in/cdn/shop/products/MWJ00016OLIVE_2.jpg?v=1740725700&width=1200' },
  { id: 2, name: 'Classic Sneakers', price: 79.99, image: 'https://baccabucci.com/cdn/shop/products/MG_6024-min_85a8fdba-e6aa-436c-8b36-f89e78c4fd95.jpg?v=1679387547' },
  { id: 3, name: 'Modern Backpack', price: 39.99, image: 'https://i.etsystatic.com/18815814/r/il/df2fe5/3320117150/il_fullxfull.3320117150_1hu4.jpg' },
  { id: 4, name: 'Leather Wallet', price: 29.99, image: 'https://craftandglory.in/cdn/shop/products/DSC07927_1.jpg?v=1660802328' }
  
];

let cart = [];

function initProducts() {
  const grid = document.getElementById('product-grid');
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

function addToCart(id) {
  const prod = products.find(p => p.id === id);
  cart.push(prod);
  updateCartUI();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById('cart-count').innerText = cart.length;
  const ul = document.getElementById('cart-items');
  ul.innerHTML = '';
  cart.forEach((item, idx) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} — $${item.price.toFixed(2)}`;
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.onclick = () => removeFromCart(idx);
    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function toggleNav() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Initialize
initProducts();

    // ----- Selecting Elements -----
    const productList = document.getElementById('productList');
    const cartBody = document.getElementById('cartBody');
    const cartTotal = document.getElementById('cartTotal');
    const promoInput = document.getElementById('promoInput');
    const applyPromoBtn = document.getElementById('applyPromoBtn');

    // ----- Sample Products -----
    const products = [
      { id: 1, name: 'Wireless Headphones', price: 1500, image:'download.jpeg' },
      { id: 2, name: 'Smart Watch', price: 2200, image:'smartwatch.jpeg' },
      { id: 3, name: 'Bluetooth Speaker', price: 1800, image:'Speaker.jpeg' },
      { id: 4, name: 'Gaming Mouse', price: 900, image:'mouse.jpeg' },
    ];

    // ----- Load Cart from Local Storage -----
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // ----- Display Products Dynamically -----
    function displayProducts() {
      productList.innerHTML = '';
      products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${p.image}" alt="${p.name}">
          <h4>${p.name}</h4>
          <p>₹${p.price}</p>
          <button>Add to Cart</button>
        `;
        const addBtn = card.querySelector('button');
        addBtn.addEventListener('click', () => addToCart(p));
        productList.appendChild(card);
      });
    }

    // ----- Add Product to Cart -----
    function addToCart(product) {
      const existing = cart.find(item => item.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      saveCart();
      renderCart();
    }

    // ----- Render Cart -----
    function renderCart() {
      cartBody.innerHTML = '';
      let total = 0;

      cart.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${item.name}</td>
          <td>${item.price}</td>
          <td>
            <button class="qty-btn">-</button> ${item.qty} <button class="qty-btn">+</button>
          </td>
          <td>${item.price * item.qty}</td>
          <td><button class="remove">Remove</button></td>
        `;

        const [minusBtn, plusBtn] = tr.querySelectorAll('.qty-btn');
        const removeBtn = tr.querySelector('.remove');

        minusBtn.addEventListener('click', () => updateQty(item.id, -1));
        plusBtn.addEventListener('click', () => updateQty(item.id, 1));
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        cartBody.appendChild(tr);
        total += item.price * item.qty;
      });

      // Apply promo if available
      const promo = sessionStorage.getItem('promo');
      if (promo === 'SAVE10') {
        total = total * 0.9;
      }

      cartTotal.textContent = `Total: ₹${total.toFixed(2)}`;
    }

    // ----- Update Quantity -----
    function updateQty(id, change) {
      const item = cart.find(p => p.id === id);
      if (!item) return;
      item.qty += change;
      if (item.qty <= 0) removeFromCart(id);
      saveCart();
      renderCart();
    }

    // ----- Remove from Cart -----
    function removeFromCart(id) {
      cart = cart.filter(p => p.id !== id);
      saveCart();
      renderCart();
    }

    // ----- Save to Local Storage -----
    function saveCart() {
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    // ----- Promo Code -----
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim();
      if (code === 'SAVE10') {
        sessionStorage.setItem('promo', code);
        alert('Promo applied! 10% discount added.');
      } else {
        alert('Invalid promo code.');
      }
      renderCart();
    });

    // Initial Load
    displayProducts();
    renderCart();
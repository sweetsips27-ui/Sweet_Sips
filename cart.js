(() => {
  const products = {
    lemon: ['Lemon & Parsley', 18],
    spiced: ['Molasses & Spiced Butter', 18],
    pesto: ['Pesto & Walnut', 18],
    roasted: ['Roasted Butter & Molasses', 18],
    garlic: ['Roasted Garlic Butter', 18],
    strawberry: ['White Chocolate & Strawberry', 18],
    apple: ['Apple & Cinnamon', 18],
    tomato: ['Basil & Sun-Dried Tomato', 18],
    onion: ['Caramelized Onion', 18],
    paprika: ['Smoked Paprika Butter', 18],
    almonds: ['Cream Cheese & Almonds', 18],
    herbes: ['Intense Fines Herbes Butter', 18],
    chocolate: ['Dark Chocolate & Sea Salt', 18],
    rosemary: ['Olive Oil & Rosemary', 18],
    honey: ['Brown Butter, Honey & Vanilla', 18],
    coffee: ['Coffee & Cocoa', 18],
    provolone: ['Melted Provolone Cheese', 18],
    curry: ['Coconut Curry', 18],
    parmesan: ['Golden Parmesan Butter', 18],
    'holiday-chocolate': ['Holiday Hot Chocolate', 18],
    gingerbread: ['Gingerbread', 18]
  };
  const meltFlavors = {
    'roasted-garlic': ['Roasted Garlic Butter', '01-roasted-garlic-butter.jpg'],
    'golden-parmesan': ['Golden Parmesan Butter', '02-golden-parmesan-butter.jpg'],
    'pesto-walnuts': ['Pesto and Walnuts', '03-pesto-walnuts.jpg'],
    'hot-honey': ['Hot Honey Butter', '04-hot-honey-butter.jpg'],
    'roasted-dark-molasses': ['Roasted Butter and Dark Molasses', '05-roasted-butter-dark-molasses.jpg'],
    'basil-tomato': ['Basil and Sun-Dried Tomato', '06-basil-sun-dried-tomato.jpg'],
    'vegan-coconut-curry': ['Vegan Tropics: Coconut Curry', '07-vegan-tropics-coconut-curry.jpg'],
    'olive-rosemary': ['Olive Oil and Rosemary', '08-olive-oil-rosemary.jpg'],
    'cream-cheese-almonds': ['Cream Cheese and Almonds', '09-cream-cheese-almonds.jpg'],
    'fines-herbes': ['Intense Fines Herbes Butter', '10-intense-fines-herbs-butter.jpg'],
    provolone: ['Melted Provolone Cheese', '11-melted-provolone-cheese.jpg'],
    'smoked-paprika': ['Smoked Paprika Butter', '12-smoked-paprika-butter.jpg'],
    'lemon-parsley': ['Lemon and Parsley', '13-lemon-parsley.jpg'],
    'caramelized-onion': ['Caramelized Onion', '14-caramelized-onion.jpg'],
    'molasses-spiced': ['Molasses and Spiced Butter', '15-molasses-spiced-butter.jpg'],
    'dark-chocolate-sea-salt': ['Dark Chocolate and Sea Salt', '16-dark-chocolate-sea-salt.jpg'],
    'white-chocolate-strawberry': ['White Chocolate and Strawberry', '17-white-chocolate-strawberry.jpg'],
    'brown-butter-honey': ['Brown Butter, Honey and Vanilla', '18-brown-butter-honey-vanilla.jpg'],
    'apple-cinnamon': ['Apple and Cinnamon', '19-apple-cinnamon.jpg'],
    'coffee-cocoa': ['Coffee and Cocoa', '20-coffee-cocoa.jpg'],
    'white-chocolate-pistachio': ['White Chocolate and Pistachio', '21-white-chocolate-pistachio.jpg'],
    'peanut-butter-chocolate': ['Peanut Butter Chocolate', '22-peanut-butter-chocolate.jpg'],
    'sweet-coconut': ['Sweet Coconut Based', '23-sweet-coconut.jpg'],
    'hot-chocolate': ['Hot Chocolate', '24-hot-chocolate.jpg'],
    gingerbread: ['Gingerbread', '25-gingerbread.jpg']
  };
  Object.entries(meltFlavors).forEach(([id, [name]]) => {
    products[`melt-${id}`] = [`Butter Melts — ${name}`, 12, 'Butter melts · selected flavor'];
  });
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('fondue-cart-v1') || '{}'); } catch {}
  cart = Object.fromEntries(Object.entries(cart).filter(([id, quantity]) =>
    products[id] && Number.isInteger(Number(quantity)) && Number(quantity) > 0
  ).map(([id, quantity]) => [id, Number(quantity)]));
  const panel = document.querySelector('[data-cart-panel]');
  const shade = document.querySelector('[data-cart-overlay]');
  const draw = () => {
    const count = Object.entries(cart).reduce((sum, [id, qty]) => sum + (products[id] ? qty : 0), 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => el.textContent = count);
    const items = document.querySelector('[data-cart-items]');
    let total = 0;
    const ids = Object.keys(cart).filter(id => products[id] && cart[id] > 0);
    items.innerHTML = ids.length ? ids.map(id => {
      const [name, price, detail = '12 oz · reusable cup'] = products[id], qty = cart[id]; total += price * qty;
      return `<div class="cart-row"><b>${name} · $${(price * qty).toFixed(2)}</b><p>${detail}</p><div class="qty"><button data-change="${id}" data-delta="-1" aria-label="Remove one ${name}">−</button><span>${qty}</span><button data-change="${id}" data-delta="1" aria-label="Add one ${name}">+</button></div></div>`;
    }).join('') : '<p class="empty">Your cart is empty for now.</p>';
    document.querySelector('[data-cart-total]').textContent = `$${total.toFixed(2)}`;
    document.dispatchEvent(new CustomEvent('sweet-sips-cart-updated', { detail: { total } }));
    try { localStorage.setItem('fondue-cart-v1', JSON.stringify(cart)); } catch {}
  };
  const open = () => { panel.classList.add('open'); shade.classList.add('open'); panel.setAttribute('aria-hidden', 'false'); };
  const close = () => { panel.classList.remove('open'); shade.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); };
  document.addEventListener('click', event => {
    const add = event.target.closest('[data-add-to-cart]');
    if (add) { const id = add.dataset.addToCart; cart[id] = (cart[id] || 0) + 1; draw(); open(); }
    if (event.target.closest('[data-add-butter-melts]')) {
      const flavor = document.querySelector('[data-melt-select]').value;
      const id = `melt-${flavor}`;
      cart[id] = (cart[id] || 0) + 1;
      draw(); open();
    }
    if (event.target.closest('[data-cart-open]')) open();
    if (event.target.closest('[data-cart-close]') || event.target.matches('[data-cart-overlay]')) close();
    const change = event.target.closest('[data-change]');
    if (change) { const id = change.dataset.change; cart[id] = (cart[id] || 0) + Number(change.dataset.delta); if (cart[id] <= 0) delete cart[id]; draw(); }
  });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-melt-select]')) return;
    const [name, image] = meltFlavors[event.target.value];
    const preview = document.querySelector('[data-melt-image]');
    preview.src = `fondue-card-crops/${image}`;
    preview.alt = `${name} butter melts`;
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  document.addEventListener('sweet-sips-order-paid', () => { cart = {}; draw(); close(); });
  draw();
})();

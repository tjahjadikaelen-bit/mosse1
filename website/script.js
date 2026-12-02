// Product data. Prices are from the MOSSÉ product catalogue (illustrative, in RMB).
// Shower tablets use a crop of the collection photo; tile = [column, row] in that grid.
const products = [
  { id: 'reset', name: 'RESET Shower Tablets', cat: 'shower', price: 39, line: 'Eucalyptus & mint', pack: '3 tablets', tile: [0, 0],
    desc: 'A crisp tablet that turns a daily rinse into a refreshing sensory ritual. Place it on the shower floor, away from the direct stream.' },
  { id: 'unwind', name: 'UNWIND Shower Tablets', cat: 'shower', price: 39, line: 'Lavender & chamomile', pack: '3 tablets', tile: [1, 0],
    desc: 'A soft floral tablet for a slower evening routine. Designed for shower use only.' },
  { id: 'awaken', name: 'AWAKEN Shower Tablets', cat: 'shower', price: 39, line: 'Sweet orange & lemongrass', pack: '3 tablets', tile: [2, 0],
    desc: 'A bright citrus tablet that brings a lively, fresh scent to the start of the day.' },
  { id: 'forest', name: 'FOREST Shower Tablets', cat: 'shower', price: 42, line: 'Cedar & pine', pack: '3 tablets', tile: [3, 0],
    desc: 'A woodsy tablet inspired by the clean, grounding scent of a forest walk.' },
  { id: 'coast', name: 'COAST Shower Tablets', cat: 'shower', price: 42, line: 'Sea salt & bergamot', pack: '3 tablets', tile: [4, 0],
    desc: 'A fresh, airy tablet with a breezy citrus-and-mineral scent.' },
  { id: 'garden', name: 'GARDEN Shower Tablets', cat: 'shower', price: 42, line: 'Rosemary & green tea', pack: '3 tablets', tile: [0, 1],
    desc: 'An herbal tablet with a green, aromatic profile for a clean-feeling shower.' },
  { id: 'sunrise', name: 'SUNRISE Shower Tablets', cat: 'shower', price: 42, line: 'Grapefruit & basil', pack: '3 tablets', tile: [1, 1],
    desc: 'A zesty tablet pairing sparkling citrus with a green herbal note. Made for morning showers.' },
  { id: 'cloud', name: 'CLOUD Shower Tablets', cat: 'shower', price: 39, line: 'Cotton blossom & oat', pack: '3 tablets', tile: [2, 1],
    desc: 'A gentle, clean-scented tablet for anyone who prefers understated fragrance.' },
  { id: 'moss', name: 'MOSS Shower Tablets', cat: 'shower', price: 42, line: 'Vetiver & green leaves', pack: '3 tablets', tile: [3, 1],
    desc: 'An earthy tablet with a fresh green profile, inspired by damp moss and garden air.' },
  { id: 'dusk', name: 'DUSK Shower Tablets', cat: 'shower', price: 42, line: 'Sandalwood & vanilla', pack: '3 tablets', tile: [4, 1],
    desc: 'A warm, softly sweet tablet for a comforting end-of-day routine.' },

  { id: 'pocket-calm', name: 'POCKET CALM Roll-on', cat: 'aromatherapy', price: 49, line: 'Lavender & bergamot', pack: '10 ml glass roller',
    desc: 'A pocket-sized fragrance blend for a personal scent ritual while travelling or between classes. Apply externally as directed.' },
  { id: 'slow-evening', name: 'SLOW EVENING Candle', cat: 'aromatherapy', price: 79, line: 'Sandalwood & vanilla', pack: 'Approx. 200 g',
    desc: 'A clean-lined candle with a warm, mellow fragrance for an unhurried evening at home. Trim the wick and follow candle safety instructions.' },
  { id: 'quiet-space', name: 'QUIET SPACE Room Mist', cat: 'aromatherapy', price: 59, line: 'Lavender & cedar', pack: '100 ml spray',
    desc: 'A fine room mist with a soft woody-floral scent for refreshing indoor spaces. Keep away from eyes and delicate surfaces.' },
  { id: 'sleep-sachet', name: 'SLEEP RITUAL Sachet', cat: 'aromatherapy', price: 29, line: 'Lavender & chamomile', pack: '1 sachet',
    desc: 'A fabric sachet filled with dried botanicals for a drawer or bedside table. Not for consumption.' },

  { id: 'hand-cream', name: 'HERBAL Hand Cream', cat: 'body', price: 49, line: 'Shea & rosemary', pack: '50 ml tube',
    desc: 'A compact hand cream for keeping hands feeling soft throughout the day. External use only.' },
  { id: 'bath-soak', name: 'RELAX Bath Soak', cat: 'body', price: 69, line: 'Lavender & mineral salt', pack: '250 g pouch',
    desc: 'A mineral bath soak with a gentle lavender scent for a slow, at-home bathing ritual.' },
  { id: 'body-oil', name: 'BOTANICAL Body Oil', cat: 'body', price: 89, line: 'Jojoba & calendula', pack: '100 ml',
    desc: 'A lightweight-feeling body oil that leaves skin conditioned after bathing. Patch test before first use.' },
  { id: 'body-lotion', name: 'DAILY Body Lotion', cat: 'body', price: 79, line: 'Green tea & aloe-inspired', pack: '200 ml pump',
    desc: 'A daily body lotion with a fresh botanical scent and an easy-spread texture.' },

  { id: 'reed', name: 'REED Diffuser', cat: 'home', price: 89, line: 'Citrus & cedar', pack: '100 ml',
    desc: 'A reed diffuser that gently scents a room without a flame. Use on a stable surface.' },
  { id: 'cotton-towel', name: 'COTTON Bath Towel', cat: 'home', price: 99, line: 'Earth-tone cotton', pack: 'Approx. 70 x 140 cm',
    desc: 'A soft, absorbent everyday towel in a muted earth-tone palette. Wash before first use.' },

  { id: 'mindful-tea', name: 'MINDFUL Tea Blend', cat: 'tea', price: 49, line: 'Chamomile & lemongrass', pack: '15 tea bags',
    desc: 'A caffeine-free herbal infusion with a mellow floral and citrus profile. Check the label for allergens.' },
  { id: 'daily-reset-kit', name: 'THE DAILY RESET KIT', cat: 'gifts', price: 89, line: 'Shower tablets & body mist', pack: 'Gift-ready box',
    desc: 'A starter set pairing a refreshing shower tablet trio with a matching body mist.' },
  { id: 'evening-kit', name: 'THE EVENING RITUAL KIT', cat: 'gifts', price: 99, line: 'Candle & sleep sachet', pack: 'Gift-ready box',
    desc: 'A warm candle and botanical sachet curated for a slower evening atmosphere.' },
  { id: 'complete-collection', name: 'THE COMPLETE RITUAL COLLECTION', cat: 'gifts', price: 299, line: 'Nine best-selling products', pack: 'Keepsake box',
    desc: 'A premium gift collection bringing together shower, fragrance, rest and mindful-living favourites.' },
];

const grid = document.getElementById('grid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const productDlg = document.getElementById('productDlg');
const productBody = document.getElementById('productBody');
const cartDlg = document.getElementById('cartDlg');
const cartBody = document.getElementById('cartBody');

let activeFilter = 'all';
let cart = JSON.parse(localStorage.getItem('mosse-cart') || '{}');

const money = (n) => '¥' + n;
const byId = (id) => products.find((p) => p.id === id);

function mediaHTML(p) {
  if (p.tile) {
    return `<span class="media tile" style="--c:${p.tile[0]};--r:${p.tile[1]}" role="img" aria-label="${p.name} box and tablets"></span>`;
  }
  return `<span class="media ph ${p.cat}"><span>${p.name}</span></span>`;
}

function cardHTML(p) {
  return `
    <article class="item">
      <button class="item-open" type="button" data-open="${p.id}" aria-label="View ${p.name}">
        ${mediaHTML(p)}
        <span class="name">${p.name}</span>
        <span class="line">${p.line}</span>
      </button>
      <div class="row">
        <span class="price">${money(p.price)}</span>
        <button class="add" type="button" data-add="${p.id}">Add to bag</button>
      </div>
    </article>`;
}

function renderGrid() {
  const list = products.filter((p) => activeFilter === 'all' || p.cat === activeFilter);
  grid.innerHTML = list.map(cardHTML).join('');
  document.querySelectorAll('.filters button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.filter === activeFilter));
  });
}

function setFilter(cat) {
  activeFilter = cat;
  renderGrid();
}

function saveCart() {
  localStorage.setItem('mosse-cart', JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  cartCount.textContent = Object.values(cart).reduce((s, q) => s + q, 0);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

function openProduct(id) {
  const p = byId(id);
  productBody.innerHTML = `
    <div class="dlg-body">
      ${mediaHTML(p)}
      <div class="dlg-text">
        <h2 id="productTitle">${p.name}</h2>
        <p class="line">${p.line}</p>
        <p class="price">${money(p.price)}</p>
        <p>${p.desc}</p>
        <p class="meta">${p.pack}</p>
        <button class="btn" type="button" data-add="${p.id}">Add to bag</button>
      </div>
    </div>`;
  productDlg.showModal();
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, q]) => q > 0);

  if (entries.length === 0) {
    cartBody.innerHTML = `
      <h2 id="cartTitle">Your bag</h2>
      <p class="empty">Your bag is empty. <a href="#shop">Browse the collection</a>.</p>`;
    return;
  }

  const subtotal = entries.reduce((s, [id, q]) => s + byId(id).price * q, 0);
  const shipping = subtotal >= 150 ? 0 : 12;

  cartBody.innerHTML = `
    <h2 id="cartTitle">Your bag</h2>
    ${entries.map(([id, q]) => {
      const p = byId(id);
      return `
        <div class="bag-line">
          <span class="name">${p.name}</span>
          <span>${money(p.price * q)}</span>
          <div class="qty">
            <button type="button" data-qty="${id}" data-d="-1" aria-label="Remove one ${p.name}">−</button>
            <span>${q}</span>
            <button type="button" data-qty="${id}" data-d="1" aria-label="Add one ${p.name}">+</button>
          </div>
          <button class="remove" type="button" data-remove="${id}">Remove</button>
        </div>`;
    }).join('')}
    <div class="totals">
      <p>Subtotal <span style="float:right">${money(subtotal)}</span></p>
      <p>Delivery <span style="float:right">${shipping ? money(shipping) : 'Free'}</span></p>
      <p class="grand">Total <span style="float:right">${money(subtotal + shipping)}</span></p>
      <p class="note">Free delivery over ¥150. Delivery fee is a demo value.</p>
    </div>

    <form class="checkout" id="checkout">
      <h3>Delivery details</h3>
      <label>Full name <input name="name" required autocomplete="name"></label>
      <label>Email <input name="email" type="email" required autocomplete="email"></label>
      <label>Address <input name="address" required autocomplete="street-address"></label>
      <button class="btn" type="submit">Place order</button>
      <p class="note">This is a demo checkout. No payment is taken and no order is sent.</p>
    </form>`;
}

// Events
document.addEventListener('click', (e) => {
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) {
    setFilter(filterBtn.dataset.filter);
    return;
  }

  const open = e.target.closest('[data-open]');
  if (open) {
    openProduct(open.dataset.open);
    return;
  }

  const add = e.target.closest('[data-add]');
  if (add) {
    addToCart(add.dataset.add);
    const original = add.textContent;
    add.textContent = 'Added';
    setTimeout(() => { add.textContent = original; }, 1200);
    return;
  }

  const qty = e.target.closest('[data-qty]');
  if (qty) {
    changeQty(qty.dataset.qty, Number(qty.dataset.d));
    return;
  }

  const remove = e.target.closest('[data-remove]');
  if (remove) {
    delete cart[remove.dataset.remove];
    saveCart();
    renderCart();
    return;
  }

  if (e.target.closest('#cartBtn')) {
    renderCart();
    cartDlg.showModal();
  }
});

cartBody.addEventListener('submit', (e) => {
  if (e.target.id !== 'checkout') return;
  e.preventDefault();
  cart = {};
  saveCart();
  cartBody.innerHTML = `
    <h2 id="cartTitle">Thank you</h2>
    <p>Your demo order is placed. No payment was taken, and nothing was sent to a real address.</p>`;
});

// Close dialogs with the close button or by clicking the backdrop
document.querySelectorAll('dialog').forEach((d) => {
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('.close')) d.close();
  });
});

renderGrid();
updateCount();

/* Loaded by Leo - Premium Cookie Brand Logic */

// --- Data ---
const PRODUCTS = [
  {
    id: 'biscoff-bomb',
    name: 'Biscoff Bomb',
    flavor: 'lotus',
    popular: true,
    description: 'Loaded with biscoff spread, white chocolate chips and lotus biscuits..',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/lotus.png?raw=true',
    tags: ['Lotus']
  },
  {
    id: 'muy-bueno',
    name: 'Muy Bueno',
    flavor: 'bueno',
    popular: true,
    description: 'Loaded with Nutella, white & milk chocolate chips and kinder bueno wafers.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/bueno.png?raw=true',
    tags: ['Chocolate', 'Nutella']
  },
  {
    id: 'smores-campfire',
    name: 'Smores Campfire',
    flavor: 'smores',
    popular: true,
    description: "Loaded with marshmallows, Graham crackers,  chocolate chips and Hershey's chocolate.",
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/smores.png?raw=true',
    tags: ['Chocolate']
  },
  {
    id: 'reeses-pb-cup',
    name: 'Reeses PB cup',
    flavor: 'reeses',
    scale: 1.6,
    description: "Loaded with peanut butter, chocolate chips and Reese's peanut butter cups.",
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/reece.png?raw=true',
    tags: ['PB']
  },
  {
    id: 'nutella-core',
    name: 'Nutella core',
    flavor: 'nutella',
    description: 'Loaded with Nutella and chocolate chips.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/nutella.png?raw=true',
    tags: ['Chocolate', 'Nutella']
  },
  {
    id: 'cookie-monster',
    name: 'Cookie Monster',
    flavor: 'mm',
    scale: 2.15,
    description: 'Loaded with Nutella, chocolate chips and m&ms.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/cookiemonster.png?raw=true',
    tags: ['Nutella']
  },
  {
    id: 'cookiesncream',
    name: 'Cookies N Cream',
    flavor: 'oreo',
    new: true,
    scale: 1.7,
    description: 'Loaded with Oreo crumbs, white chocolate chips & white chocolate.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/cookiesncream.png?raw=true',
    tags: ['New']
  },
  {
    id: 'kitkatkrunch',
    name: 'Kitkat Krunch',
    flavor: 'kitkat',
    new: true,
    description: 'Loaded with Nutella, chocolate chips and Kitkat wafers.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/kitkatkrunch.png?raw=true',
    tags: ['New']
  },
  {
    id: 'maltmadness',
    name: 'Malt Madness',
    flavor: 'malteser',
    new: true,
    description: 'Loaded with Nutella, chocolate chips and Malteser chocolates.',
    image: 'https://github.com/solomonvenables-create/loaded-by-leo-assets/blob/main/maltmadness.png?raw=true',
    tags: ['New']
  }
];

const BUNDLES = [
  { id: 'bundle-3', count: 3, price: 35, label: 'Bundle of 3' },
  { id: 'bundle-6', count: 6, price: 65, label: 'Bundle of 6' },
  { id: 'bundle-9', count: 9, price: 95, label: 'Bundle of 9' }
];

// --- State ---
let cart = [];
let activeFilter = 'All';
let selectedBoxSize = null;
let selectedFlavors = [];

// --- DOM Elements ---
const nav = document.querySelector('nav');
const mobileMenu = document.getElementById('mobile-menu');
const cartDrawer = document.getElementById('cart-drawer');
const productModal = document.getElementById('product-modal');
const boxSelectionModal = document.getElementById('box-selection-modal');
const flavourModal = document.getElementById('flavour-modal');
const productGrid = document.getElementById('product-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartSummaryContainer = document.getElementById('cart-summary');
const cartCountElement = document.getElementById('cart-count');
const orderForm = document.getElementById('order-form');

// --- Initialization ---
function init() {
  renderProducts();
  setupEventListeners();
  updateCartUI();
}

// --- Functions ---

function renderProducts() {
  let filtered = PRODUCTS;
  if (activeFilter === 'popular') {
    filtered = PRODUCTS.filter(p => p.popular);
  } else if (activeFilter === 'new') {
    filtered = PRODUCTS.filter(p => p.new);
  }

    productGrid.innerHTML = filtered.map((product, index) => `
    <div class="product-card flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 animate-fade-in" data-flavor="${product.flavor}" data-product-id="${product.id}" style="animation-delay: ${index * 0.1}s">
      <div class="w-full md:w-1/2 flex flex-col items-center cursor-pointer group" onclick="openProductModal('${product.id}')">
        <div class="relative w-[240px] h-[240px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden flex items-center justify-center transition-transform duration-700 group-hover:scale-[1.05] z-10">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain block mx-auto transform scale-[${product.scale || 2}] transition-transform duration-700 group-hover:scale-[${(product.scale || 2) * 1.1}] group-hover:rotate-6">
        </div>
        <button class="mt-8 opacity-0 group-hover:opacity-100 bg-white text-brand-burgundy border border-brand-burgundy/20 px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all transform translate-y-2 group-hover:translate-y-0 shadow-lg z-20">
          View Details
        </button>
      </div>
      <div class="w-full md:w-1/2 text-center md:text-left">
        <div class="flex gap-2 mb-6 justify-center md:justify-start">
          ${product.tags.map(tag => `<span class="text-[10px] font-bold uppercase tracking-widest bg-brand-accent/15 px-3 py-1 rounded-full text-brand-accent">${tag}</span>`).join('')}
        </div>
        <h3 class="text-4xl md:text-6xl mb-6 leading-tight">${product.name}</h3>
        <p class="text-lg md:text-xl text-brand-text/70 mb-10 leading-relaxed font-body font-medium uppercase tracking-wide">${product.description}</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button onclick="openBoxSelectionModal()" class="bg-brand-burgundy text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-text transition-all shadow-lg active:scale-95">
            Build Your Box
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function setupEventListeners() {
  // Scroll events
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('py-4');
      nav.classList.remove('py-6');
    } else {
      nav.classList.remove('py-4');
      nav.classList.add('py-6');
    }
    
    // Active section highlighting
    const sections = ['home', 'menu', 'bundles', 'process', 'order'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top >= -100 && rect.top <= 300) {
          document.querySelectorAll('nav button').forEach(btn => {
            if (btn.getAttribute('onclick')?.includes(id)) {
              btn.classList.add('text-brand-burgundy');
            } else {
              btn.classList.remove('text-brand-burgundy');
            }
          });
        }
      }
    });
  });

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-brand-burgundy', 'text-white', 'shadow-lg');
        b.classList.add('bg-white', 'text-brand-text');
      });
      btn.classList.add('bg-brand-burgundy', 'text-white', 'shadow-lg');
      btn.classList.remove('bg-white', 'text-brand-text');
      renderProducts();
    });
  });

  // Order form
  orderForm.addEventListener('submit', handleInstagramCheckout);

  // ESC key to close modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeMenu();
      closeModal('product-modal');
      closeModal('box-selection-modal');
      closeModal('flavour-modal');
    }
  });

  // Listen for method changes to update delivery fee in cart
  orderForm.querySelectorAll('input[name="method"]').forEach(input => {
    input.addEventListener('change', () => {
      updateCartUI();
    });
  });
}

function openProductModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  const modalContent = productModal.querySelector('.modal-content');
  modalContent.innerHTML = `
    <div class="product-card active flex flex-col md:flex-row w-full h-full" data-flavor="${product.flavor}">
      <button onclick="closeModal('product-modal')" class="absolute top-8 right-8 z-30 p-3 bg-white/80 backdrop-blur rounded-full shadow-lg hover:bg-brand-peach transition-colors">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>
      <div class="w-full md:w-1/2 bg-white/10 flex items-center justify-center p-12">
        <div class="relative w-[240px] h-[240px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden flex items-center justify-center z-10">
          <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain block mx-auto transform scale-[${product.scale || 2}] hover:scale-[${(product.scale || 2) * 1.1}] transition-transform duration-700">
        </div>
      </div>
      <div class="w-full md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
        <div class="flex gap-2 mb-4">
          ${product.tags.map(tag => `<span class="text-[10px] font-bold uppercase tracking-widest bg-brand-accent/15 px-3 py-1 rounded-full text-brand-accent">${tag}</span>`).join('')}
        </div>
        <h2 class="text-4xl md:text-5xl mb-6 leading-tight">${product.name}</h2>
        <p class="text-lg text-brand-text/70 mb-10 leading-relaxed uppercase font-bold tracking-wide font-body">${product.description}</p>
        <div class="flex flex-col gap-3">
          <button onclick="openBoxSelectionModal()" class="w-full bg-brand-burgundy text-white py-5 rounded-full font-bold uppercase tracking-widest hover:bg-brand-text transition-all shadow-xl flex items-center justify-center gap-3 active:scale-[0.98]">
            Build Your Box
          </button>
          <button onclick="closeModal('product-modal')" class="md:hidden w-full bg-white text-brand-text py-4 rounded-full font-bold uppercase tracking-widest hover:bg-brand-peach/30 transition-all border border-brand-peach/50 active:scale-[0.98]">
            Close
          </button>
        </div>
      </div>
    </div>
  `;
  
  productModal.classList.remove('hidden');
  productModal.classList.add('flex');
  lucide.createIcons();
}

function openBoxSelectionModal() {
  closeModal('product-modal');
  boxSelectionModal.classList.remove('hidden');
  boxSelectionModal.classList.add('flex');
}

function openBundleModal(id) {
  const bundle = BUNDLES.find(b => b.id === id);
  if (!bundle) return;
  openFlavourSelectionModal(bundle.count);
}

function openFlavourSelectionModal(boxSize) {
  selectedBoxSize = boxSize;
  selectedFlavors = [];
  closeModal('box-selection-modal');
  
  renderFlavourModal();
  flavourModal.classList.remove('hidden');
  flavourModal.classList.add('flex');
}

function renderFlavourModal() {
  const modalContent = flavourModal.querySelector('.modal-content');
  const progress = (selectedFlavors.length / selectedBoxSize) * 100;
  
  modalContent.innerHTML = `
    <div class="p-8 md:p-10 border-b border-brand-peach/20 flex justify-between items-center sticky top-0 bg-white z-20">
      <div>
        <h2 class="text-2xl md:text-3xl mb-1">Choose your flavours</h2>
        <p class="text-xs font-bold uppercase tracking-widest opacity-40">Fill your box — mix any flavours you like</p>
      </div>
      <button onclick="closeModal('flavour-modal')" class="p-3 hover:bg-brand-peach rounded-full transition-colors">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>
    </div>
    
    <div class="hidden md:block px-8 md:px-10 py-4 bg-brand-card border-b border-brand-peach/10">
      <div class="flex justify-between items-center mb-2">
        <span class="text-xs font-bold uppercase tracking-widest text-brand-burgundy">
          ${selectedFlavors.length} of ${selectedBoxSize} cookies selected
        </span>
        <span class="text-[10px] font-bold uppercase tracking-widest opacity-40">
          ${selectedFlavors.length === selectedBoxSize ? 'Your box is ready!' : 'Keep picking...'}
        </span>
      </div>
      <div class="progress-bar-container">
        <div class="progress-bar-fill" style="width: ${progress}%"></div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-8 md:p-10 space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${PRODUCTS.map(product => {
          const count = selectedFlavors.filter(f => f === product.name).length;
          return `
            <div class="flex items-center justify-between p-4 bg-brand-card rounded-3xl border border-brand-peach/10 hover:border-brand-accent transition-all">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="${product.image}" class="w-full h-full object-contain transform scale-[${product.scale || 2}]" alt="">
                </div>
                <span class="text-sm tracking-wide">${product.name}</span>
              </div>
              <div class="flex items-center gap-3">
                <button onclick="updateSelectedFlavor('${product.name}', -1)" class="p-2 hover:text-brand-burgundy disabled:opacity-20 transition-colors" ${count === 0 ? 'disabled' : ''}>
                  <i data-lucide="minus" class="w-5 h-5"></i>
                </button>
                <span class="font-bold w-4 text-center">${count}</span>
                <button onclick="updateSelectedFlavor('${product.name}', 1)" class="p-2 hover:text-brand-burgundy disabled:opacity-20 transition-colors" ${selectedFlavors.length === selectedBoxSize ? 'disabled' : ''}>
                  <i data-lucide="plus" class="w-5 h-5"></i>
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <p class="text-center text-[10px] font-bold uppercase tracking-widest opacity-40 mt-8">Most people mix 2–3 flavours</p>
    </div>

    <!-- Sticky Progress for Mobile -->
    <div class="md:hidden sticky-progress">
      <div class="flex justify-between items-center mb-2">
        <span class="text-[10px] font-bold uppercase tracking-widest text-brand-burgundy">
          ${selectedFlavors.length} / ${selectedBoxSize} selected
        </span>
        <span class="text-[10px] font-bold uppercase tracking-widest opacity-40">
          ${selectedFlavors.length === selectedBoxSize ? 'Ready!' : 'Picking...'}
        </span>
      </div>
      <div class="progress-bar-container !my-0">
        <div class="progress-bar-fill" style="width: ${progress}%"></div>
      </div>
    </div>

    <div class="p-8 md:p-10 bg-brand-card border-t border-brand-peach/20 sticky bottom-0 z-20">
      <div class="flex justify-between items-center mb-6">
        <span class="text-xs font-bold uppercase tracking-widest opacity-40">Box of ${selectedBoxSize}</span>
        <span class="text-2xl text-brand-burgundy">${BUNDLES.find(b => b.count === selectedBoxSize).price}DHS</span>
      </div>
      <div class="flex flex-col gap-3">
        <button 
          onclick="addBoxToCart()"
          class="w-full bg-brand-burgundy text-white py-5 rounded-full font-bold uppercase tracking-widest hover:bg-brand-text transition-all shadow-xl disabled:opacity-50 active:scale-[0.98]"
          ${selectedFlavors.length !== selectedBoxSize ? 'disabled' : ''}
        >
          Add Box to Order
        </button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function updateSelectedFlavor(name, delta) {
  if (delta > 0) {
    if (selectedFlavors.length < selectedBoxSize) {
      selectedFlavors.push(name);
    }
  } else {
    const idx = selectedFlavors.indexOf(name);
    if (idx > -1) {
      selectedFlavors.splice(idx, 1);
    }
  }
  renderFlavourModal();
}

function addBoxToCart() {
  const bundle = BUNDLES.find(b => b.count === selectedBoxSize);
  cart.push({
    id: `box-${selectedBoxSize}-${Date.now()}`,
    name: `Box of ${selectedBoxSize}`,
    quantity: 1,
    price: bundle.price,
    type: 'box',
    boxSize: selectedBoxSize,
    flavors: [...selectedFlavors]
  });
  closeModal('flavour-modal');
  updateCartUI();
  openCart();
  
  // Show toast
  showToast("Box added to order");
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 bg-brand-burgundy text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm shadow-2xl z-[100] animate-fade-in';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    toast.style.transition = 'all 0.5s ease';
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

function addToCart(id, type) {
  // DEPRECATED: Individual cookies are no longer sold.
  // This function is kept for compatibility but redirected.
  openBoxSelectionModal();
}

function addBundleToCart() {
  // DEPRECATED: Use addBoxToCart instead.
  addBoxToCart();
}

function updateCartUI() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const formData = new FormData(orderForm);
  const method = formData.get('method') || 'Pickup';
  const deliveryFee = method === 'Delivery' ? 20 : 0;
  const total = subtotal + deliveryFee;

  cartCountElement.textContent = count;
  cartCountElement.classList.toggle('hidden', count === 0);

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center opacity-30">
        <i data-lucide="shopping-bag" class="w-20 h-20 mb-4"></i>
        <p class="text-xl font-bold uppercase tracking-widest">Your cart is empty</p>
      </div>
    `;
    cartSummaryContainer.innerHTML = '';
  } else {
    cartItemsContainer.innerHTML = cart.map(item => {
      // Group flavors for display
      const flavorCounts = {};
      if (item.flavors) {
        item.flavors.forEach(f => {
          flavorCounts[f] = (flavorCounts[f] || 0) + 1;
        });
      }
      const flavorList = Object.entries(flavorCounts).map(([name, qty]) => `${name} x${qty}`).join(', ');

      return `
        <div class="flex justify-between items-start gap-4">
          <div class="flex-1">
            <h4 class="text-lg">${item.name}</h4>
            <p class="text-xs text-brand-text/60 uppercase font-bold mt-1 leading-relaxed">${flavorList}</p>
            <div class="flex items-center gap-4 mt-4">
              <div class="flex items-center gap-3 bg-brand-card px-3 py-1.5 rounded-full border border-brand-peach/20">
                <button onclick="updateQuantity('${item.id}', -1)" class="p-1 hover:text-brand-burgundy">
                  <i data-lucide="minus" class="w-4 h-4"></i>
                </button>
                <span class="font-bold text-sm w-4 text-center">${item.quantity}</span>
                <button onclick="updateQuantity('${item.id}', 1)" class="p-1 hover:text-brand-burgundy">
                  <i data-lucide="plus" class="w-4 h-4"></i>
                </button>
              </div>
              <button onclick="updateQuantity('${item.id}', -${item.quantity})" class="text-red-500 hover:text-red-700">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
          <div class="text-right">
            <p class="font-heading text-lg text-brand-burgundy">${item.price * item.quantity}dhs</p>
          </div>
        </div>
      `;
    }).join('');

    cartSummaryContainer.innerHTML = `
      <div class="flex justify-between items-center text-sm font-bold uppercase tracking-widest opacity-60">
        <span>Subtotal</span>
        <span>${subtotal}dhs</span>
      </div>
      ${deliveryFee > 0 ? `
      <div class="flex justify-between items-center text-sm font-bold uppercase tracking-widest text-brand-burgundy">
        <span>Delivery Fee</span>
        <span>+20dhs</span>
      </div>
      ` : ''}
      <div class="flex justify-between items-center pt-4 border-t border-brand-peach/30">
        <span class="text-sm font-bold uppercase tracking-widest opacity-40">Total</span>
        <span class="text-3xl text-brand-burgundy">${total}dhs</span>
      </div>
    `;
  }

  // Update checkout buttons state
  const checkoutButtons = document.querySelectorAll('button[onclick*="Checkout"]');
  const cartDrawerActions = cartDrawer.querySelector('.flex-col.gap-3');
  let emptyCartHint = cartDrawer.querySelector('.empty-cart-hint');
  
  if (cart.length === 0) {
    checkoutButtons.forEach(btn => {
      btn.disabled = true;
      btn.classList.add('opacity-50', 'cursor-not-allowed');
    });
    if (!emptyCartHint && cartDrawerActions) {
      const hint = document.createElement('p');
      hint.className = 'empty-cart-hint text-[10px] text-center opacity-40 uppercase font-bold tracking-widest mt-2';
      hint.textContent = 'Add items to cart to checkout';
      cartDrawerActions.insertBefore(hint, cartDrawerActions.querySelector('button[onclick="closeCart()"]'));
    }
  } else {
    checkoutButtons.forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('opacity-50', 'cursor-not-allowed');
    });
    if (emptyCartHint) emptyCartHint.remove();
  }

  lucide.createIcons();
}

function updateQuantity(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
  }
  updateCartUI();
}

function generateOrderMessage() {
  const formData = new FormData(orderForm);
  const name = formData.get('name') || "Not provided";
  const phone = formData.get('phone') || "Not provided";
  const method = formData.get('method') || "Not provided";
  const notes = formData.get('notes') || "None";

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = method === 'Delivery' ? 20 : 0;
  const total = subtotal + deliveryFee;

  let message = `Loaded by Leo — Order Request 🍪\n`;
  message += `Name: ${name}\n`;
  message += `Phone: ${phone}\n`;
  message += `Method: ${method}\n`;
  message += `Notes: ${notes}\n\n`;

  cart.forEach(item => {
    message += `Box: ${item.boxSize} (${item.boxSize})\n`;
    message += `Flavours:\n`;
    
    const flavorCounts = {};
    item.flavors.forEach(f => {
      flavorCounts[f] = (flavorCounts[f] || 0) + 1;
    });
    
    Object.entries(flavorCounts).forEach(([flavor, qty]) => {
      message += `${flavor} x${qty}\n`;
    });
    message += `\n`;
  });

  message += `Subtotal: ${subtotal} DHS\n`;
  message += `Total: ${total} DHS\n\n`;
  
  if (method === 'Delivery') {
    message += `Preferred delivery area (if delivery): [Please specify]\n\n`;
  }

  message += `Please confirm availability for this week’s bake.`;
  return message;
}

function handleInstagramCheckout(e) {
  e.preventDefault();
  
  if (cart.length === 0) {
    showToast("Please choose a box and select flavours first.");
    return;
  }

  // Enforce box size match for each item in cart
  for (const item of cart) {
    if (item.flavors.length !== item.boxSize) {
      alert(`Your box is ${item.boxSize}. Please select exactly ${item.boxSize} cookies.`);
      return;
    }
  }

  const message = generateOrderMessage();

  // Copy to clipboard
  copyToClipboard(message);
  
  // Show copy modal
  openModal('copy-modal');
  
  // Setup copy again button
  const copyAgainBtn = document.getElementById('copy-again-btn');
  if (copyAgainBtn) {
    copyAgainBtn.onclick = () => copyToClipboard(message);
  }

  // Open Instagram DM
  setTimeout(() => {
    window.open('https://ig.me/m/loadedbyleo', '_blank');
  }, 1500);
}

function handleWhatsAppCheckout(e) {
  e.preventDefault();
  
  let message;
  if (cart.length === 0) {
    message = "Hi Loaded by Leo, I'd like to place an order. Could you help me choose my box and flavours?";
  } else {
    // Enforce box size match for each item in cart
    for (const item of cart) {
      if (item.flavors.length !== item.boxSize) {
        alert(`Your box is ${item.boxSize}. Please select exactly ${item.boxSize} cookies.`);
        return;
      }
    }
    message = generateOrderMessage();
  }

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/971559478045?text=${encodedMessage}`;

  // Copy to clipboard as fallback/convenience
  copyToClipboard(message);
  
  // Open WhatsApp
  window.open(whatsappUrl, '_blank');
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Order copied to clipboard!");
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast("Order copied to clipboard!");
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
  }
}

// --- UI Helpers ---

function openCart() {
  cartDrawer.classList.remove('hidden');
  setTimeout(() => {
    cartDrawer.querySelector('.drawer-content').classList.remove('translate-x-full');
    cartDrawer.querySelector('.drawer-overlay').classList.remove('opacity-0');
  }, 10);
}

function closeCart() {
  cartDrawer.querySelector('.drawer-content').classList.add('translate-x-full');
  cartDrawer.querySelector('.drawer-overlay').classList.add('opacity-0');
  setTimeout(() => {
    cartDrawer.classList.add('hidden');
  }, 400);
}

function openMenu() {
  mobileMenu.classList.remove('hidden');
  mobileMenu.classList.add('flex');
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    lucide.createIcons();
  }
}

function closeMenu() {
  mobileMenu.classList.add('hidden');
  mobileMenu.classList.remove('flex');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  closeMenu();
}

// Start the app
init();

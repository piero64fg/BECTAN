const WHATSAPP_NUMBER = '51923438511';
const products = [
  { id: 1, name: 'Mango - Maracuyá', price: 10.00, desc: 'Sabor tropical y refrescante', img: 'https://cocinalh.es/wp-content/uploads/2020/04/Zumo-mango-maracuya-manzana_natural-juice.jpg' },
  { id: 2, name: 'Fresa - Plátano', price: 12.00, desc: 'Dulce y cremoso', img: 'https://imag.bonviveur.com/batido-de-fresa-y-platano.jpg' },
  { id: 3, name: 'Limón - Hierba Buena', price: 10.00, desc: 'Vitaminas para tu día', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3OB-jdv5uTwyn1jHEVr7zHxEBy7qGdvBP5Q&s' },
  { id: 4, name: 'Piña - Hierba Buena', price: 9.50, desc: 'Refrescante y digestivo, con un toque herbal natural.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr6l9r_TAepBE5PZ0DNjFcaJNDbNSLpQoKog&s' },
  { id: 5, name: 'Papaya - Naranja', price: 9.00, desc: 'Rico en vitamina C, suave y energizante.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmBTpYXEfpcQy5N-1IzPaQlaVDkGN14PT1OJkiLWqLhHMIl0La4kjo-xecA9YMG4raXqU&usqp=CAU' },
  { id: 6, name: 'Arándano - Manzana Verde', price: 11.00, desc: 'Antioxidante y ligeramente ácido, perfecto para revitalizarte.', img: 'https://imag.bonviveur.com/sugerencia-de-presentacion-del-zumo-de-arandanos.jpg' },
  { id: 7, name: 'Melón - Limón', price: 9.50, desc: 'Equilibrio perfecto entre dulzura y frescura cítrica.', img: 'https://thumbs.dreamstime.com/b/limonada-de-mel%C3%B3n-o-mojito-y-jugo-lima-con-rodajas-hielo-machacadas-hojas-menta-bebida-fresca-org%C3%A1nica-verano-infundida-cola-278913565.jpg' },
  { id: 8, name: 'Maracuyá - Piña', price: 10.00, desc: 'Exótico, ácido y vibrante, ideal para los días calurosos.', img: 'https://buenprovecho.hn/wp-content/uploads/2020/01/Jugo-de-maracuya-pi%C3%B1a-y-mango.jpg' },
  { id: 9, name: 'Mandarina - Zanahoria', price: 9.00, desc: 'Energía natural con alto contenido en vitamina A.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1KnSMIQcxweB-WsSZSmSvvj7vKlI5w8zwpZQ_n5LAAq-D8hLZcsGC0hTPr2JrlT-ZRpw&usqp=CAU' }

];

// Productos para canje
const rewards = [
  { id: 101, name: 'Jugo Especial de Temporada', points: 50, desc: 'Una combinación exclusiva de frutas de temporada' },
  { id: 102, name: 'Botella Reutilizable Premium', points: 80, desc: 'Botella de vidrio con diseño exclusivo Bectan' },
  { id: 103, name: 'Pack Familiar (3 jugos)', points: 120, desc: 'Pack especial para compartir en familia' },
  { id: 104, name: 'Jugo + Snack Saludable', points: 70, desc: 'Tu jugo favorito acompañado de un snack natural' },
  { id: 105, name: 'Descuento del 15% en tu próxima compra', points: 60, desc: 'Ahorra en tu siguiente pedido con este descuento especial' },
{ id: 106, name: 'Jugo Detox Verde', points: 55, desc: 'Mezcla saludable con espinaca, piña y manzana verde' },
{ id: 107, name: 'Bolsa Ecológica Bectan', points: 90, desc: 'Bolsa reutilizable con diseño ecológico de la marca' },
{ id: 108, name: 'Combo Refrescante', points: 100, desc: 'Incluye dos jugos naturales y una botella de agua mineral' },
{ id: 109, name: 'Membresía Cliente Frecuente (1 mes)', points: 150, desc: 'Accede a beneficios y descuentos exclusivos durante un mes' },
{ id: 110, name: 'Jugo Energizante', points: 65, desc: 'Combinación de naranja, zanahoria y jengibre para revitalizarte' },
{ id: 111, name: 'Descuento del 25% en Packs Familiares', points: 110, desc: 'Ideal para tus compras grupales o familiares' },
{ id: 112, name: 'Pulsera Bectan de Silicona', points: 40, desc: 'Luce tu compromiso con el consumo saludable' }

];

const cart = {};
let currentUser = null;

// Códigos de ejemplo (en un sistema real, estos vendrían de una base de datos)
const validCodes = {
  'RJONO566': 10,
  'EROFPR76': 25,
  'RIPWMP65': 50,
  'PDKPKR46': 20,
  'EPOEFE56': 15
};

function renderProducts() {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'col-md-6 col-lg-4'; // Esto creará 2 columnas en móvil/tablet y 3 en desktop
    div.innerHTML = `
      <div class="card h-100 shadow-sm p-2 product-card">
        <img src="${p.img}" class="card-img-top" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <div class="product-info">
            <h5 class="card-title">${p.name}</h5>
            <p class="text-muted mb-3">${p.desc}</p>
          </div>
          <div class="product-price">S/${p.price.toFixed(2)}</div>
          <div class="product-actions">
            <button class="btn btn-success" onclick="addToCart(${p.id})">Agregar</button>
          </div>
        </div>
      </div>`;
    grid.appendChild(div);
  });
}

function renderRewards() {
  const grid = document.getElementById('rewards-grid');
  grid.innerHTML = '';
  rewards.forEach(r => {
    const div = document.createElement('div');
    div.className = 'col-md-6 col-lg-3';
    div.innerHTML = `
      <div class="card h-100 shadow-sm p-2 reward-card">
        <div class="card-body d-flex flex-column justify-content-between">
          <div>
            <h5>${r.name}</h5>
            <p class="text-muted mb-2">${r.desc}</p>
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <span class="reward-points">${r.points} pts</span>
            <button class="btn btn-success btn-sm" onclick="redeemReward(${r.id})" ${currentUser && currentUser.points >= r.points ? '' : 'disabled'}>Canjear</button>
          </div>
        </div>
      </div>`;
    grid.appendChild(div);
  });
}

function addToCart(id) {
  if (!cart[id]) cart[id] = { ...products.find(p => p.id === id), qty: 0 };
  cart[id].qty++;
  updateCartUI();
  openCartDrawer();
}

function updateCartUI() {
  const itemsDiv = document.getElementById('cart-items');
  const emptyDiv = document.getElementById('cart-empty');
  itemsDiv.innerHTML = '';
  const keys = Object.keys(cart);

  if (keys.length === 0) {
    emptyDiv.style.display = 'block';
    document.getElementById('cart-total').textContent = 'S/0.00';
    document.getElementById('cart-count').textContent = '0';
    return;
  }

  emptyDiv.style.display = 'none';
  let total = 0;
  keys.forEach(k => {
    const it = cart[k];
    total += it.price * it.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${it.img}" alt="${it.name}" width="54" height="54" class="rounded">
      <div class="flex-fill">
        <div class="d-flex justify-content-between align-items-center">
          <div><strong>${it.name}</strong><div class="text-muted">S/${it.price.toFixed(2)} x ${it.qty}</div></div>
          <div class="d-flex flex-column gap-1">
            <button class="btn btn-sm btn-success" onclick="changeQty(${it.id}, 1)">+</button>
            <button class="btn btn-sm btn-outline-success" onclick="changeQty(${it.id}, -1)">-</button>
          </div>
        </div>
      </div>`;
    itemsDiv.appendChild(div);
  });

  document.getElementById('cart-total').textContent = 'S/' + total.toFixed(2);
  document.getElementById('cart-count').textContent = keys.reduce((s, k) => s + cart[k].qty, 0);
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  updateCartUI();
}

function clearCart() {
  for (const k in cart) delete cart[k];
  updateCartUI();
}

function toggleCart(event) {
  if (event) {
    event.stopPropagation();
  }
  document.getElementById('cart-drawer').classList.toggle('open');
}

function openCartDrawer(event) {
  if (event) {
    event.stopPropagation();
  }
  document.getElementById('cart-drawer').classList.add('open');
}

function checkout() {
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();

  if (!name || !phone) {
    alert('Por favor ingresa tu nombre y teléfono.');
    return;
  }

  const keys = Object.keys(cart);
  if (keys.length === 0) {
    alert('Tu pedido está vacío.');
    return;
  }

  let total = 0;
  let lines = [];
  keys.forEach(k => {
    const it = cart[k];
    total += it.price * it.qty;
    lines.push(`${it.qty} x ${it.name} (S/${it.price.toFixed(2)})`);
  });

  const message = `Hola, quiero hacer un pedido:\n\nNombre: ${name}\nTeléfono: ${phone}\nDirección: ${address || '-'}\n\nPedido:\n${lines.join('\n')}\n\nTotal: S/${total.toFixed(2)}\n\nGracias.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

function openWhatsAppQuick() {
  const text = encodeURIComponent('Hola, quiero información sobre los jugos.');
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  window.open(url, '_blank');
}

// Funciones para el sistema de canjes
function toggleLogin() {
  const modal = document.getElementById('login-modal');
  modal.classList.toggle('show');
}

function login() {
  const email = document.getElementById('modal-login-email').value.trim();
  
  if (!email) {
    alert('Por favor ingresa tu correo electrónico.');
    return;
  }
  
  // En un sistema real, aquí validaríamos con una base de datos
  // Por ahora, simulamos un login exitoso
  
  // Recuperar usuario del localStorage o crear uno nuevo
  let user = JSON.parse(localStorage.getItem(`user_${email}`));
  
  if (!user) {
    user = {
      email: email,
      name: email.split('@')[0],
      points: 0
    };
    localStorage.setItem(`user_${email}`, JSON.stringify(user));
  }
  
  currentUser = user;
  
  // Actualizar UI
  document.getElementById('user-name').textContent = user.name;
  document.getElementById('user-points').textContent = user.points;
  document.getElementById('points-display').textContent = user.points;
  
  // Mostrar sección de canjes
  document.getElementById('canjes-login').classList.add('d-none');
  document.getElementById('canjes-content').classList.remove('d-none');
  document.getElementById('user-info').classList.remove('d-none');
  document.getElementById('login-btn').classList.add('d-none');
  
  // Mostrar mensaje de éxito y cerrar modal
  document.getElementById('login-success').classList.remove('d-none');
  document.getElementById('modal-login-form').classList.add('d-none');
  
  // Renderizar recompensas
  renderRewards();
  
  // Cerrar modal después de 2 segundos
  setTimeout(() => {
    toggleLogin();
    document.getElementById('login-success').classList.add('d-none');
    document.getElementById('modal-login-form').classList.remove('d-none');
    document.getElementById('modal-login-email').value = '';
  }, 2000);
}

function redeemCode() {
  if (!currentUser) {
    alert('Por favor inicia sesión primero.');
    return;
  }
  
  const code = document.getElementById('code-input').value.trim().toUpperCase();
  
  if (!code) {
    alert('Por favor ingresa un código.');
    return;
  }
  
  if (validCodes[code]) {
    // Sumar puntos al usuario
    currentUser.points += validCodes[code];
    localStorage.setItem(`user_${currentUser.email}`, JSON.stringify(currentUser));
    
    // Actualizar UI
    document.getElementById('user-points').textContent = currentUser.points;
    document.getElementById('points-display').textContent = currentUser.points;
    
    // Limpiar campo
    document.getElementById('code-input').value = '';
    
    // Mostrar mensaje de éxito
    alert(`¡Felicidades! Has canjeado ${validCodes[code]} puntos.`);
    
    // Actualizar recompensas
    renderRewards();
  } else {
    alert('Código inválido o ya ha sido utilizado.');
  }
}

function redeemReward(rewardId) {
  if (!currentUser) return;
  
  const reward = rewards.find(r => r.id === rewardId);
  
  if (!reward) return;
  
  if (currentUser.points < reward.points) {
    alert('No tienes suficientes puntos para canjear este producto.');
    return;
  }
  
  if (confirm(`¿Estás seguro de que quieres canjear ${reward.points} puntos por "${reward.name}"?`)) {
    // Restar puntos
    currentUser.points -= reward.points;
    localStorage.setItem(`user_${currentUser.email}`, JSON.stringify(currentUser));
    
    // Actualizar UI
    document.getElementById('user-points').textContent = currentUser.points;
    document.getElementById('points-display').textContent = currentUser.points;
    
    // Mostrar mensaje de éxito
    alert(`¡Felicidades! Has canjeado "${reward.name}". Presenta este mensaje al recoger tu producto.`);
    
    // Actualizar recompensas
    renderRewards();
  }
}

// Funciones para cerrar el carrito
function setupCartCloseOnClickOutside() {
  document.addEventListener('click', function(event) {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartButton = document.querySelector('button[onclick="toggleCart(event)"]');
    
    if (cartDrawer.classList.contains('open') && 
        !cartDrawer.contains(event.target) && 
        !cartButton.contains(event.target)) {
      cartDrawer.classList.remove('open');
    }
  });
}

function setupCartCloseOnEscape() {
  document.addEventListener('keydown', function(event) {
    const cartDrawer = document.getElementById('cart-drawer');
    if (event.key === 'Escape' && cartDrawer.classList.contains('open')) {
      cartDrawer.classList.remove('open');
    }
  });
}

// Inicialización
document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();
updateCartUI();
renderRewards();
setupCartCloseOnClickOutside();
setupCartCloseOnEscape();

// Verificar si hay un usuario logueado al cargar la página
window.addEventListener('DOMContentLoaded', () => {
  // En un sistema real, aquí verificaríamos si hay una sesión activa
  // Por ahora, simplemente mostramos la sección de login
});
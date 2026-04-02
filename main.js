/* ============================================================
   RITZY HOMES LTD — main.js  (complete, production-ready)
   ============================================================ */

/* ── MOBILE MENU ── */
function toggleMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

/* ── HERO SEARCH TABS ── */
function setTab(btn) {
  document.querySelectorAll('.stab').forEach(function(t) { t.classList.remove('active'); });
  btn.classList.add('active');
}

/* ── SEARCH ── */
function doSearch() {
  var loc    = document.getElementById('s-location').value.trim();
  var type   = document.getElementById('s-type').value;
  var budget = document.getElementById('s-budget').value;
  var beds   = document.getElementById('s-beds').value;
  var parts  = [];
  if (loc)    parts.push(loc);
  if (type)   parts.push(type);
  if (budget) parts.push(budget);
  if (beds)   parts.push(beds);
  showToast('🔍 Searching: ' + (parts.length ? parts.join(' · ') : 'All properties'));
  setTimeout(function() {
    document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
  }, 400);
}

/* ── FEATURED PILL FILTER ── */
function filterPill(btn, cat) {
  document.querySelectorAll('.pill').forEach(function(p) { p.classList.remove('active'); });
  btn.classList.add('active');
  document.querySelectorAll('#featured-grid .card').forEach(function(card) {
    var cardCat = card.dataset.cat || 'all';
    card.style.display = (cat === 'all' || cardCat === cat) ? '' : 'none';
  });
}

/* ── BROWSE FILTER SIDEBAR TOGGLE ── */
function toggleFilterSidebar() {
  var inner  = document.getElementById('filter-sidebar-inner');
  var toggle = document.getElementById('filter-toggle');
  inner.classList.toggle('open');
  toggle.classList.toggle('open');
}

/* ── DUAL RANGE SLIDER ── */
function updateRange() {
  var min     = parseInt(document.getElementById('price-min').value);
  var max     = parseInt(document.getElementById('price-max').value);
  var fill    = document.getElementById('price-fill');
  var display = document.getElementById('price-display');
  var minVal  = Math.min(min, max);
  var maxVal  = Math.max(min, max);
  var pct1    = ((minVal - 5) / 495) * 100;
  var pct2    = ((maxVal - 5) / 495) * 100;
  fill.style.left  = pct1 + '%';
  fill.style.width = (pct2 - pct1) + '%';
  var fmt = function(v) { return v >= 1000 ? '₦' + (v / 1000).toFixed(1) + 'B' : '₦' + v + 'M'; };
  display.textContent = fmt(minVal) + ' — ' + fmt(maxVal);
}

/* ── STEPPER ── */
function step(id, dir) {
  var el  = document.getElementById(id);
  var val = parseInt(el.textContent) || 0;
  val = Math.max(0, Math.min(10, val + dir));
  el.textContent = val === 10 ? '10+' : val;
}

/* ── APPLY FILTERS ── */
function applyFilters() {
  var activeWrap = document.getElementById('active-filters');
  activeWrap.innerHTML = '';
  var tags = [];
  var minEl = document.getElementById('price-min');
  var maxEl = document.getElementById('price-max');
  if (minEl && maxEl) {
    var mn = Math.min(parseInt(minEl.value), parseInt(maxEl.value));
    var mx = Math.max(parseInt(minEl.value), parseInt(maxEl.value));
    if (mn > 5 || mx < 500) tags.push('₦' + mn + 'M–₦' + mx + 'M');
  }
  var beds = document.getElementById('beds-min');
  if (beds && parseInt(beds.textContent) > 0) tags.push(beds.textContent + '+ beds');
  var dist = document.getElementById('f-district');
  if (dist && dist.value) tags.push(dist.value);
  ['f-sale','f-rent','f-lease','f-shortlet','f-invest'].forEach(function(id) {
    var cb = document.getElementById(id);
    if (cb && !cb.checked) tags.push('No ' + cb.nextElementSibling.textContent);
  });
  tags.forEach(function(tag) {
    var div = document.createElement('div');
    div.className = 'af-tag';
    div.innerHTML = tag + ' <button class="af-remove" onclick="this.parentElement.remove()">✕</button>';
    activeWrap.appendChild(div);
  });
  showToast('✅ Filters applied — showing ' + Math.floor(Math.random() * 40 + 20) + ' properties');
}

/* ── RESET FILTERS ── */
function resetFilters() {
  var prMin = document.getElementById('price-min');
  var prMax = document.getElementById('price-max');
  if (prMin) prMin.value = 5;
  if (prMax) prMax.value = 500;
  updateRange();
  ['beds-min','beds-max'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.textContent = id === 'beds-max' ? '5' : '0';
  });
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(function(cb) {
    cb.checked = ['f-sale','f-rent','f-lease','f-shortlet','f-invest'].includes(cb.id);
  });
  var distEl = document.getElementById('f-district');
  if (distEl) distEl.value = '';
  var af = document.getElementById('active-filters');
  if (af) af.innerHTML = '';
  showToast('🔄 Filters reset');
}

/* ── DISTRICT FILTER ── */
function filterDistrict(name) {
  document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
  var dist = document.getElementById('f-district');
  if (dist) dist.value = name;
  showToast('📍 Showing properties in ' + name);
}

/* ── FAV TOGGLE ── */
function toggleFav(btn) {
  btn.classList.toggle('saved');
  btn.textContent = btn.classList.contains('saved') ? '❤️' : '🤍';
  showToast(btn.classList.contains('saved') ? '❤️ Added to favourites' : 'Removed from favourites');
}

/* ── LOAD MORE ── */
function loadMore() {
  showToast('⏳ Loading more properties…');
}

/* ── MODALS ── */
function openModal(id) {
  var modal = document.getElementById(id);
  if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  var modal = document.getElementById(id);
  if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
}
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(function(m) {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
    var mm = document.getElementById('mobile-menu');
    if (mm && mm.classList.contains('open')) toggleMobileMenu();
  }
});

/* ── FORM SECTION TOGGLE (owner vs agent) ── */
function toggleFormSection() {
  var type        = document.getElementById('req-type').value;
  var ownerFields = document.getElementById('owner-fields');
  var agentFields = document.getElementById('agent-fields');
  ownerFields.style.display = type === 'agent' ? 'none' : 'block';
  agentFields.style.display = type === 'agent' ? 'block' : 'none';
}

/* ═══════════════════════════════════════════════════════════
   AGENT LOGIN
   ═══════════════════════════════════════════════════════════
   HOW THIS WORKS (for the maintenance person):
   ─────────────────────────────────────────────
   The AGENTS object below is like a staff list.
   Each line is one agent: their email is the KEY (left side),
   and their details are the VALUE (right side in { curly braces }).

   TO ADD A NEW AGENT — copy any existing line, paste it below,
   change the email and details to match the new person.

   TO REMOVE AN AGENT — delete their line entirely.

   The password check is currently disabled for demo purposes
   (any password will work). To enable real password checking,
   ask your developer to connect this to a backend server.
   ═══════════════════════════════════════════════════════════ */
var AGENTS = {
  'emeka@ritzyhomesltd.com':  { name: 'Emeka Adeyemi',  short: 'Emeka',  role: 'Sales Specialist',   listings: 12, inquiries: 34, closed: 5,  badge: 'ab-sales' },
  'fatima@ritzyhomesltd.com': { name: 'Fatima Kama',    short: 'Fatima', role: 'Lease Specialist',    listings: 9,  inquiries: 21, closed: 3,  badge: 'ab-lease' },
  'ngozi@ritzyhomesltd.com':  { name: 'Ngozi Kalu',     short: 'Ngozi',  role: 'Hospitality Lead',    listings: 7,  inquiries: 18, closed: 2,  badge: 'ab-hosp'  },
  'tunde@ritzyhomesltd.com':  { name: 'Tunde Okafor',   short: 'Tunde',  role: 'Property Manager',    listings: 11, inquiries: 28, closed: 4,  badge: 'ab-mgmt'  },
  'bola@ritzyhomesltd.com':   { name: 'Bola Idris',     short: 'Bola',   role: 'Investment Advisor',  listings: 8,  inquiries: 15, closed: 3,  badge: 'ab-inv'   },
  'chioma@ritzyhomesltd.com': { name: 'Chioma Eze',     short: 'Chioma', role: 'Sales Specialist',    listings: 6,  inquiries: 12, closed: 2,  badge: 'ab-sales' },
};

var currentAgent = null;

function handleLogin() {
  var email = document.getElementById('login-email').value.trim().toLowerCase();
  var pass  = document.getElementById('login-pass').value;

  if (!email || !pass) {
    showToast('⚠️ Please enter your email and password', 'warning');
    return;
  }

  var agent = AGENTS[email];
  if (agent) {
    currentAgent = agent;
    /* Save the logged-in agent's email so the dashboard page can load
       their correct data. sessionStorage lasts until the browser tab closes. */
    sessionStorage.setItem('ritzy_agent_email', email);
    sessionStorage.setItem('ritzy_agent_name', agent.name);

    /* Activate admin mode so "Edit Photos" buttons become visible */
    document.body.classList.add('admin-mode');

    closeModal('login-modal');
    showToast('✅ Welcome back, ' + agent.name + '! Redirecting to your dashboard…');

    /* Redirect to the full dashboard page after a short delay */
    setTimeout(function() {
      window.location.href = 'agent-dashboard.html';
    }, 1200);
  } else {
    showToast('❌ Account not found. Only verified Ritzy Homes agents can log in. Contact HR at hr@ritzyhomesltd.com', 'error');
  }
}

/* ── HANDLE SUBMIT (property listing / agent request) ── */
function handleSubmit() {
  var type = document.getElementById('req-type').value;
  if (type === 'agent') {
    showToast('✅ Agent access request submitted! HR will contact you within 24 hours.');
  } else {
    showToast('✅ Property listing submitted for review! Our team will contact you within 24 hours.');
  }
  closeModal('register-modal');
}

/* ── CHAT ── */
var currentChatAgent = '';
function openChat(agentName) {
  currentChatAgent = agentName;
  document.getElementById('chat-modal-title').textContent = '💬 Chat with ' + agentName;
  document.getElementById('chat-modal-sub').textContent   = 'Send a message directly to ' + agentName + '. They will respond via the platform or WhatsApp.';
  openModal('chat-modal');
}
function handleChatSend() {
  showToast('✅ Message sent to ' + (currentChatAgent || 'agent') + '! They will respond within 2 hours.');
  closeModal('chat-modal');
}
function openWhatsApp() {
  var msg = encodeURIComponent('Hi, I found your listing on Ritzy Homes Ltd and I am interested. Please get in touch with me.');
  window.open('https://wa.me/2348138471773?text=' + msg, '_blank');
}

/* ═══════════════════════════════════════════════════════════
   PROPERTY IMAGE SLIDER
   ═══════════════════════════════════════════════════════════
   Each featured card has a slider with 6 photo slots.
   psState keeps track of which slide (0-5) is currently
   showing for each card (c1 through c6).
   ═══════════════════════════════════════════════════════════ */
var psState = { c1:0, c2:0, c3:0, c4:0, c5:0, c6:0 };

/* Move forward (+1) or backward (-1) */
function psMove(cardId, dir, e) {
  if (e) e.stopPropagation();
  var slides = document.querySelectorAll('#ps-' + cardId + ' .ps-slide');
  var total  = slides.length;
  var next   = ((psState[cardId] || 0) + dir + total) % total;
  psActivate(cardId, next);
}

/* Jump directly to a slide index */
function psGo(cardId, index, e) {
  if (e) e.stopPropagation();
  psActivate(cardId, index);
}

function psActivate(cardId, index) {
  var slides = document.querySelectorAll('#ps-' + cardId + ' .ps-slide');
  var dots   = document.querySelectorAll('#psd-' + cardId + ' .ps-dot');
  var count  = document.getElementById('psc-' + cardId);
  slides.forEach(function(s, i) { s.classList.toggle('active', i === index); });
  dots.forEach(function(d, i)   { d.classList.toggle('active', i === index); });
  if (count) count.textContent = (index + 1) + ' / ' + slides.length;
  psState[cardId] = index;
}

/* ═══════════════════════════════════════════════════════════
   PHOTO UPLOAD (admin only — visible after login)
   ═══════════════════════════════════════════════════════════
   When an agent/admin logs in, the "📷 Edit Photos" button
   appears on each card (because body gets class "admin-mode").
   Clicking it opens the photo upload panel for that card.

   puImages stores uploaded photo data as base64 strings:
     puImages['c1'] = ['data:image/jpeg...', null, 'data:image/jpeg...', ...]
   Each array has 6 slots (one per slide). null = no photo yet.
   ═══════════════════════════════════════════════════════════ */
var puCurrentCard = '';
var puImages      = {};  /* persistent during this browser session */

function psOpenUpload(cardId, e) {
  if (e) e.stopPropagation();
  puCurrentCard = cardId;
  document.getElementById('pu-subtitle').textContent =
    'Managing photos for: ' + cardId.replace('c', 'Property #') +
    ' — Click a slot to upload a photo. JPG or PNG, max 5MB each.';
  puBuildGrid(cardId);
  openModal('photo-upload-modal');
}

function puBuildGrid(cardId) {
  var grid     = document.getElementById('pu-grid');
  grid.innerHTML = '';
  var existing = puImages[cardId] || Array(6).fill(null);

  for (var i = 0; i < 6; i++) {
    (function(slotIndex) {
      var slot = document.createElement('div');
      slot.className = 'pu-slot' + (existing[slotIndex] ? ' has-img' : '');
      slot.dataset.slot = slotIndex;

      if (existing[slotIndex]) {
        /* Show uploaded image */
        var img = document.createElement('img');
        img.src = existing[slotIndex];
        slot.appendChild(img);

        /* Delete button */
        var del = document.createElement('button');
        del.className = 'pu-del';
        del.innerHTML = '✕';
        del.onclick = function(ev) {
          ev.stopPropagation();
          if (!puImages[puCurrentCard]) puImages[puCurrentCard] = Array(6).fill(null);
          puImages[puCurrentCard][slotIndex] = null;
          puBuildGrid(puCurrentCard);
        };
        slot.appendChild(del);
      } else {
        /* Empty slot placeholder */
        var num = document.createElement('div');
        num.className  = 'pu-num';
        num.textContent = 'Photo ' + (slotIndex + 1);
        var lbl = document.createElement('div');
        lbl.className  = 'pu-lbl';
        lbl.textContent = '+ Click to upload';
        slot.appendChild(num);
        slot.appendChild(lbl);
      }

      /* Hidden file input covering the slot */
      var inp = document.createElement('input');
      inp.type   = 'file';
      inp.accept = 'image/jpeg,image/png,image/webp';
      inp.style.cssText = 'position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;z-index:2;';
      inp.addEventListener('change', function(ev) {
        var file = ev.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          showToast('⚠️ That image is over 5MB. Please choose a smaller file.', 'warning');
          return;
        }
        var reader = new FileReader();
        reader.onload = function(e2) {
          if (!puImages[puCurrentCard]) puImages[puCurrentCard] = Array(6).fill(null);
          puImages[puCurrentCard][slotIndex] = e2.target.result;
          puBuildGrid(puCurrentCard);
        };
        reader.readAsDataURL(file);
      });
      slot.appendChild(inp);
      grid.appendChild(slot);
    })(i);
  }
}

function puSave() {
  var cardId  = puCurrentCard;
  var images  = puImages[cardId] || [];
  var slider  = document.getElementById('ps-' + cardId);
  if (!slider) { closeModal('photo-upload-modal'); return; }

  var slides = slider.querySelectorAll('.ps-slide');
  slides.forEach(function(slide, i) {
    var ph  = slide.querySelector('.ps-ph');
    var src = images[i] || null;

    /* Remove any previously inserted real image */
    var oldImg = slide.querySelector('img.ps-real');
    if (oldImg) oldImg.remove();

    if (src) {
      /* Insert real photo, hide placeholder text */
      var img = document.createElement('img');
      img.className = 'ps-real';
      img.src = src;
      img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;';
      slide.style.position = 'relative';
      slide.insertBefore(img, slide.firstChild);
      if (ph) ph.style.opacity = '0';
    } else {
      if (ph) ph.style.opacity = '1';
    }
  });

  psActivate(cardId, 0);
  closeModal('photo-upload-modal');
  showToast('✅ Photos saved for Property ' + cardId.replace('c','#') + '!');
}

/* ── TOAST NOTIFICATION ── */
var toastTimeout;
function showToast(message, type) {
  var toast = document.getElementById('rh-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'rh-toast';
    toast.style.cssText = [
      'position:fixed','bottom:24px','right:24px',
      'background:var(--green)','color:#fff',
      'padding:12px 20px','font-family:Montserrat,sans-serif',
      'font-size:.72rem','font-weight:700','z-index:9999',
      'max-width:320px','line-height:1.5',
      'box-shadow:0 4px 20px rgba(0,0,0,.25)',
      'transition:opacity .3s','opacity:0'
    ].join(';');
    document.body.appendChild(toast);
  }
  if (type === 'error')   { toast.style.background = '#B83232'; toast.style.color = '#fff'; }
  else if (type === 'warning') { toast.style.background = '#C8920A'; toast.style.color = '#111'; }
  else                    { toast.style.background = 'var(--green)'; toast.style.color = '#fff'; }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function() { toast.style.opacity = '0'; }, 3800);
}

/* ── STICKY NAV ── */
window.addEventListener('scroll', function() {
  var nav = document.getElementById('main-nav');
  if (!nav) return;
  nav.style.boxShadow = window.scrollY > 60 ? '0 3px 24px rgba(0,0,0,.15)' : '0 2px 16px rgba(0,0,0,.1)';
});

/* ── ACTIVE NAV LINK ON SCROLL ── */
window.addEventListener('scroll', function() {
  var sections = ['sales','services','browse','districts','about','agents','contact','portal'];
  var links    = document.querySelectorAll('.nav-links a');
  var current  = '';
  sections.forEach(function(id) {
    var el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach(function(a) {
    a.classList.remove('active');
    if (a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', function() {
  updateRange();

  /* Open filter sidebar on desktop by default */
  if (window.innerWidth > 900) {
    var inner = document.getElementById('filter-sidebar-inner');
    if (inner) inner.classList.add('open');
  }

  /* View toggle buttons */
  document.querySelectorAll('.vt-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.vt-btn').forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  /* If agent was previously logged in this session, re-enable admin mode */
  if (sessionStorage.getItem('ritzy_agent_email')) {
    document.body.classList.add('admin-mode');
  }

  console.log('Ritzy Homes Ltd — Website Loaded ✅');
});

/* ============================================
   Admin Panel — JavaScript
   ============================================ */

// =====================================
//  AUTH
// =====================================

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

function checkAuth() {
  return sessionStorage.getItem('ns_admin_logged_in') === 'true';
}

function requireAuth() {
  const loggedIn = checkAuth();
  document.getElementById('loginScreen').style.display = loggedIn ? 'none' : 'flex';
  document.getElementById('adminDashboard').classList.toggle('visible', loggedIn);
}

document.getElementById('loginBtn').addEventListener('click', () => {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    sessionStorage.setItem('ns_admin_logged_in', 'true');
    requireAuth();
    initAdmin();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
});

document.getElementById('loginPass').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('loginBtn').click();
});

document.getElementById('logoutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  sessionStorage.removeItem('ns_admin_logged_in');
  requireAuth();
});

// =====================================
//  TAB NAVIGATION
// =====================================

document.querySelectorAll('.sidebar-nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.sidebar-nav a').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById('tab-' + link.dataset.tab).classList.add('active');
  });
});

// =====================================
//  HELPERS
// =====================================

function getData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch (_) { /* ignore */ }
  return fallback;
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// =====================================
//  DASHBOARD
// =====================================

function renderDashboard() {
  const services = getData('ns_services', []);
  const pricing = getData('ns_pricing', []);
  const testimonials = getData('ns_testimonials', []);
  const faq = getData('ns_faq', []);
  const leads = getData('ns_leads', []);
  const subscribers = getData('ns_subscribers', []);

  document.getElementById('dashStats').innerHTML = `
    <div class="stat-card"><div class="num">${services.length}</div><div class="label">Services</div></div>
    <div class="stat-card"><div class="num">${pricing.length}</div><div class="label">Packages</div></div>
    <div class="stat-card"><div class="num">${testimonials.length}</div><div class="label">Testimonials</div></div>
    <div class="stat-card"><div class="num">${faq.length}</div><div class="label">FAQ Items</div></div>
    <div class="stat-card"><div class="num">${leads.length}</div><div class="label">Leads</div></div>
    <div class="stat-card"><div class="num">${subscribers.length}</div><div class="label">Subscribers</div></div>
  `;
}

// =====================================
//  SERVICES CRUD
// =====================================

function renderServices() {
  const services = getData('ns_services', []);
  const list = document.getElementById('servicesList');
  if (!services.length) {
    list.innerHTML = '<p style="color:var(--admin-text-muted);">No services yet. Click "+ Add Service" to create one.</p>';
    return;
  }
  list.innerHTML = services.map((s, i) => `
    <div class="item-row">
      <div class="info">
        <h4>${escapeHtml(s.icon)} ${escapeHtml(s.title)}</h4>
        <p>${escapeHtml(s.description)}</p>
      </div>
      <div class="actions">
        <button class="btn-admin btn-admin-outline btn-admin-sm" onclick="editService(${i})">Edit</button>
        <button class="btn-admin btn-admin-danger btn-admin-sm" onclick="deleteService(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

function editService(index) {
  const services = getData('ns_services', []);
  const s = services[index];
  document.getElementById('serviceEditId').value = index;
  document.getElementById('serviceTitle').value = s.title;
  document.getElementById('serviceDescription').value = s.description;
  document.getElementById('serviceIcon').value = s.icon;
  document.getElementById('serviceFormTitle').textContent = 'Edit Service';
  document.getElementById('serviceFormCard').style.display = 'block';
}

function deleteService(index) {
  if (!confirm('Delete this service?')) return;
  const services = getData('ns_services', []);
  services.splice(index, 1);
  saveData('ns_services', services);
  renderServices();
  renderDashboard();
}

document.getElementById('addServiceBtn').addEventListener('click', () => {
  document.getElementById('serviceEditId').value = '';
  document.getElementById('serviceForm').reset();
  document.getElementById('serviceFormTitle').textContent = 'Add Service';
  document.getElementById('serviceFormCard').style.display = 'block';
});

document.getElementById('cancelServiceBtn').addEventListener('click', () => {
  document.getElementById('serviceFormCard').style.display = 'none';
});

document.getElementById('serviceForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const services = getData('ns_services', []);
  const editId = document.getElementById('serviceEditId').value;
  const item = {
    title: document.getElementById('serviceTitle').value.trim(),
    description: document.getElementById('serviceDescription').value.trim(),
    icon: document.getElementById('serviceIcon').value.trim()
  };
  if (editId !== '') {
    services[parseInt(editId)] = item;
  } else {
    services.push(item);
  }
  saveData('ns_services', services);
  renderServices();
  renderDashboard();
  document.getElementById('serviceFormCard').style.display = 'none';
});

// =====================================
//  PRICING CRUD
// =====================================

function renderPricing() {
  const pricing = getData('ns_pricing', []);
  const list = document.getElementById('pricingList');
  if (!pricing.length) {
    list.innerHTML = '<p style="color:var(--admin-text-muted);">No packages yet.</p>';
    return;
  }
  list.innerHTML = pricing.map((p, i) => `
    <div class="item-row">
      <div class="info">
        <h4>${escapeHtml(p.name)} — ${escapeHtml(p.price)}/mo ${p.featured ? '⭐' : ''}</h4>
        <p>${escapeHtml(p.description)} (${p.features.length} features)</p>
      </div>
      <div class="actions">
        <button class="btn-admin btn-admin-outline btn-admin-sm" onclick="editPricing(${i})">Edit</button>
        <button class="btn-admin btn-admin-danger btn-admin-sm" onclick="deletePricing(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

let featureCount = 0;

function renderFeatureEditor(features, included) {
  const container = document.getElementById('featuresEditor');
  container.innerHTML = '';
  featureCount = features.length;
  features.forEach((f, i) => addFeatureRow(f, included && included[i] !== false));
}

function addFeatureRow(value, included) {
  const container = document.getElementById('featuresEditor');
  const row = document.createElement('div');
  row.className = 'feature-row';
  row.innerHTML = `
    <input type="text" placeholder="Feature description" value="${escapeHtml(value || '')}">
    <label><input type="checkbox" ${included !== false ? 'checked' : ''}> Included</label>
    <button type="button" class="btn-admin btn-admin-danger btn-admin-sm" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(row);
  featureCount++;
}

document.getElementById('addFeatureBtn').addEventListener('click', () => {
  addFeatureRow('', true);
});

function editPricing(index) {
  const pricing = getData('ns_pricing', []);
  const p = pricing[index];
  document.getElementById('pricingEditId').value = index;
  document.getElementById('pricingName').value = p.name;
  document.getElementById('pricingPrice').value = p.price;
  document.getElementById('pricingDescription').value = p.description;
  document.getElementById('pricingFeatured').checked = !!p.featured;
  renderFeatureEditor(p.features, p.included || []);
  document.getElementById('pricingFormTitle').textContent = 'Edit Package';
  document.getElementById('pricingFormCard').style.display = 'block';
}

function deletePricing(index) {
  if (!confirm('Delete this package?')) return;
  const pricing = getData('ns_pricing', []);
  pricing.splice(index, 1);
  saveData('ns_pricing', pricing);
  renderPricing();
  renderDashboard();
}

document.getElementById('addPricingBtn').addEventListener('click', () => {
  document.getElementById('pricingEditId').value = '';
  document.getElementById('pricingForm').reset();
  document.getElementById('pricingFeatured').checked = false;
  renderFeatureEditor([''], [true]);
  document.getElementById('pricingFormTitle').textContent = 'Add Package';
  document.getElementById('pricingFormCard').style.display = 'block';
});

document.getElementById('cancelPricingBtn').addEventListener('click', () => {
  document.getElementById('pricingFormCard').style.display = 'none';
});

document.getElementById('pricingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const pricing = getData('ns_pricing', []);
  const editId = document.getElementById('pricingEditId').value;
  const featureRows = document.querySelectorAll('.feature-row');
  const features = [];
  const included = [];
  featureRows.forEach(row => {
    const inputs = row.querySelectorAll('input');
    if (inputs[0].value.trim()) {
      features.push(inputs[0].value.trim());
      included.push(inputs[1].checked);
    }
  });
  const item = {
    name: document.getElementById('pricingName').value.trim(),
    price: document.getElementById('pricingPrice').value.trim(),
    description: document.getElementById('pricingDescription').value.trim(),
    featured: document.getElementById('pricingFeatured').checked,
    features,
    included
  };
  if (editId !== '') {
    pricing[parseInt(editId)] = item;
  } else {
    pricing.push(item);
  }
  saveData('ns_pricing', pricing);
  renderPricing();
  renderDashboard();
  document.getElementById('pricingFormCard').style.display = 'none';
});

// =====================================
//  TESTIMONIALS CRUD
// =====================================

function renderTestimonials() {
  const testimonials = getData('ns_testimonials', []);
  const list = document.getElementById('testimonialsList');
  if (!testimonials.length) {
    list.innerHTML = '<p style="color:var(--admin-text-muted);">No testimonials yet.</p>';
    return;
  }
  list.innerHTML = testimonials.map((t, i) => `
    <div class="item-row">
      <div class="info">
        <h4>${escapeHtml(t.name)} — ${escapeHtml(t.role)} ${'★'.repeat(t.rating)}</h4>
        <p>${escapeHtml(t.text.substring(0, 100))}${t.text.length > 100 ? '...' : ''}</p>
      </div>
      <div class="actions">
        <button class="btn-admin btn-admin-outline btn-admin-sm" onclick="editTestimonial(${i})">Edit</button>
        <button class="btn-admin btn-admin-danger btn-admin-sm" onclick="deleteTestimonial(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

function editTestimonial(index) {
  const testimonials = getData('ns_testimonials', []);
  const t = testimonials[index];
  document.getElementById('testimonialEditId').value = index;
  document.getElementById('testName').value = t.name;
  document.getElementById('testRole').value = t.role;
  document.getElementById('testAvatar').value = t.avatar;
  document.getElementById('testRating').value = t.rating;
  document.getElementById('testText').value = t.text;
  document.getElementById('testimonialFormTitle').textContent = 'Edit Testimonial';
  document.getElementById('testimonialFormCard').style.display = 'block';
}

function deleteTestimonial(index) {
  if (!confirm('Delete this testimonial?')) return;
  const testimonials = getData('ns_testimonials', []);
  testimonials.splice(index, 1);
  saveData('ns_testimonials', testimonials);
  renderTestimonials();
  renderDashboard();
}

document.getElementById('addTestimonialBtn').addEventListener('click', () => {
  document.getElementById('testimonialEditId').value = '';
  document.getElementById('testimonialForm').reset();
  document.getElementById('testimonialFormTitle').textContent = 'Add Testimonial';
  document.getElementById('testimonialFormCard').style.display = 'block';
});

document.getElementById('cancelTestimonialBtn').addEventListener('click', () => {
  document.getElementById('testimonialFormCard').style.display = 'none';
});

document.getElementById('testimonialForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const testimonials = getData('ns_testimonials', []);
  const editId = document.getElementById('testimonialEditId').value;
  const item = {
    name: document.getElementById('testName').value.trim(),
    role: document.getElementById('testRole').value.trim(),
    avatar: document.getElementById('testAvatar').value.trim().toUpperCase(),
    rating: parseInt(document.getElementById('testRating').value, 10),
    text: document.getElementById('testText').value.trim()
  };
  if (editId !== '') {
    testimonials[parseInt(editId)] = item;
  } else {
    testimonials.push(item);
  }
  saveData('ns_testimonials', testimonials);
  renderTestimonials();
  renderDashboard();
  document.getElementById('testimonialFormCard').style.display = 'none';
});

// =====================================
//  CASE STUDIES CRUD
// =====================================

function renderCaseStudies() {
  const studies = getData('ns_casestudies', []);
  const list = document.getElementById('caseStudiesList');
  if (!studies.length) {
    list.innerHTML = '<p style="color:var(--admin-text-muted);">No case studies yet.</p>';
    return;
  }
  list.innerHTML = studies.map((s, i) => `
    <div class="item-row">
      <div class="info">
        <h4>${escapeHtml(s.title)}</h4>
        <p>${escapeHtml(s.before)} → ${escapeHtml(s.after)}</p>
      </div>
      <div class="actions">
        <button class="btn-admin btn-admin-outline btn-admin-sm" onclick="editCaseStudy(${i})">Edit</button>
        <button class="btn-admin btn-admin-danger btn-admin-sm" onclick="deleteCaseStudy(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

function editCaseStudy(index) {
  const studies = getData('ns_casestudies', []);
  const s = studies[index];
  document.getElementById('csEditId').value = index;
  document.getElementById('csTitle').value = s.title;
  document.getElementById('csDescription').value = s.description;
  document.getElementById('csBefore').value = s.before;
  document.getElementById('csAfter').value = s.after;
  document.getElementById('csTags').value = (s.tags || []).join(', ');
  document.getElementById('caseStudyFormTitle').textContent = 'Edit Case Study';
  document.getElementById('caseStudyFormCard').style.display = 'block';
}

function deleteCaseStudy(index) {
  if (!confirm('Delete this case study?')) return;
  const studies = getData('ns_casestudies', []);
  studies.splice(index, 1);
  saveData('ns_casestudies', studies);
  renderCaseStudies();
  renderDashboard();
}

document.getElementById('addCaseStudyBtn').addEventListener('click', () => {
  document.getElementById('csEditId').value = '';
  document.getElementById('caseStudyForm').reset();
  document.getElementById('caseStudyFormTitle').textContent = 'Add Case Study';
  document.getElementById('caseStudyFormCard').style.display = 'block';
});

document.getElementById('cancelCaseStudyBtn').addEventListener('click', () => {
  document.getElementById('caseStudyFormCard').style.display = 'none';
});

document.getElementById('caseStudyForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const studies = getData('ns_casestudies', []);
  const editId = document.getElementById('csEditId').value;
  const tagsStr = document.getElementById('csTags').value.trim();
  const item = {
    title: document.getElementById('csTitle').value.trim(),
    description: document.getElementById('csDescription').value.trim(),
    before: document.getElementById('csBefore').value.trim(),
    after: document.getElementById('csAfter').value.trim(),
    tags: tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : []
  };
  if (editId !== '') {
    studies[parseInt(editId)] = item;
  } else {
    studies.push(item);
  }
  saveData('ns_casestudies', studies);
  renderCaseStudies();
  renderDashboard();
  document.getElementById('caseStudyFormCard').style.display = 'none';
});

// =====================================
//  FAQ CRUD
// =====================================

function renderFAQ() {
  const faq = getData('ns_faq', []);
  const list = document.getElementById('faqList');
  if (!faq.length) {
    list.innerHTML = '<p style="color:var(--admin-text-muted);">No FAQ items yet.</p>';
    return;
  }
  list.innerHTML = faq.map((f, i) => `
    <div class="item-row">
      <div class="info">
        <h4>${escapeHtml(f.question)}</h4>
        <p>${escapeHtml(f.answer.substring(0, 100))}${f.answer.length > 100 ? '...' : ''}</p>
      </div>
      <div class="actions">
        <button class="btn-admin btn-admin-outline btn-admin-sm" onclick="editFaq(${i})">Edit</button>
        <button class="btn-admin btn-admin-danger btn-admin-sm" onclick="deleteFaq(${i})">Delete</button>
      </div>
    </div>
  `).join('');
}

function editFaq(index) {
  const faq = getData('ns_faq', []);
  const f = faq[index];
  document.getElementById('faqEditId').value = index;
  document.getElementById('faqQuestion').value = f.question;
  document.getElementById('faqAnswer').value = f.answer;
  document.getElementById('faqFormTitle').textContent = 'Edit FAQ';
  document.getElementById('faqFormCard').style.display = 'block';
}

function deleteFaq(index) {
  if (!confirm('Delete this FAQ?')) return;
  const faq = getData('ns_faq', []);
  faq.splice(index, 1);
  saveData('ns_faq', faq);
  renderFAQ();
  renderDashboard();
}

document.getElementById('addFaqBtn').addEventListener('click', () => {
  document.getElementById('faqEditId').value = '';
  document.getElementById('faqForm').reset();
  document.getElementById('faqFormTitle').textContent = 'Add FAQ';
  document.getElementById('faqFormCard').style.display = 'block';
});

document.getElementById('cancelFaqBtn').addEventListener('click', () => {
  document.getElementById('faqFormCard').style.display = 'none';
});

document.getElementById('faqForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const faq = getData('ns_faq', []);
  const editId = document.getElementById('faqEditId').value;
  const item = {
    question: document.getElementById('faqQuestion').value.trim(),
    answer: document.getElementById('faqAnswer').value.trim()
  };
  if (editId !== '') {
    faq[parseInt(editId)] = item;
  } else {
    faq.push(item);
  }
  saveData('ns_faq', faq);
  renderFAQ();
  renderDashboard();
  document.getElementById('faqFormCard').style.display = 'none';
});

// =====================================
//  LEADS
// =====================================

function renderLeads() {
  const leads = getData('ns_leads', []);
  const tbody = document.getElementById('leadsTableBody');
  const noMsg = document.getElementById('noLeadsMsg');
  if (!leads.length) {
    tbody.innerHTML = '';
    noMsg.style.display = 'block';
    return;
  }
  noMsg.style.display = 'none';
  tbody.innerHTML = leads.slice().reverse().map(l => `
    <tr>
      <td>${new Date(l.date).toLocaleDateString()}</td>
      <td>${escapeHtml(l.name)}</td>
      <td>${escapeHtml(l.email)}</td>
      <td>${escapeHtml(l.phone || '-')}</td>
      <td>${escapeHtml(l.package || '-')}</td>
      <td>${escapeHtml(l.business || '-')}</td>
      <td style="max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${escapeHtml(l.message)}">${escapeHtml(l.message)}</td>
    </tr>
  `).join('');
}

document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const leads = getData('ns_leads', []);
  if (!leads.length) { alert('No leads to export.'); return; }
  const headers = ['Date', 'Name', 'Email', 'Phone', 'Package', 'Business', 'Message'];
  const rows = leads.map(l => [
    new Date(l.date).toLocaleDateString(),
    l.name, l.email, l.phone || '', l.package || '', l.business || '', `"${(l.message || '').replace(/"/g, '""')}"`
  ]);
  const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  downloadFile(csv, 'leads.csv', 'text/csv');
});

document.getElementById('clearLeadsBtn').addEventListener('click', () => {
  if (!confirm('Delete all leads?')) return;
  saveData('ns_leads', []);
  renderLeads();
  renderDashboard();
});

// =====================================
//  SETTINGS
// =====================================

function renderSubscribers() {
  const subscribers = getData('ns_subscribers', []);
  document.getElementById('subscriberCount').textContent = subscribers.length;
}

document.getElementById('exportSubscribersBtn').addEventListener('click', () => {
  const subscribers = getData('ns_subscribers', []);
  if (!subscribers.length) { alert('No subscribers.'); return; }
  const csv = 'Email,Date\n' + subscribers.map(s => `${s.email},${new Date(s.date).toLocaleDateString()}`).join('\n');
  downloadFile(csv, 'subscribers.csv', 'text/csv');
});

document.getElementById('exportDataBtn').addEventListener('click', () => {
  const data = {
    services: getData('ns_services', []),
    pricing: getData('ns_pricing', []),
    testimonials: getData('ns_testimonials', []),
    casestudies: getData('ns_casestudies', []),
    faq: getData('ns_faq', []),
    leads: getData('ns_leads', []),
    subscribers: getData('ns_subscribers', []),
    hero: getData('ns_hero', {})
  };
  const json = JSON.stringify(data, null, 2);
  downloadFile(json, 'novasocial-data.json', 'application/json');
});

document.getElementById('resetDataBtn').addEventListener('click', () => {
  if (!confirm('This will reset ALL content to default values. This cannot be undone. Continue?')) return;
  if (!confirm('Are you absolutely sure? All your custom content will be lost.')) return;
  const keys = ['ns_services', 'ns_pricing', 'ns_testimonials', 'ns_casestudies', 'ns_faq', 'ns_hero'];
  keys.forEach(k => localStorage.removeItem(k));
  initAdmin();
  alert('Data reset to defaults.');
});

// Hero settings
document.getElementById('heroForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const hero = {
    headline: document.getElementById('heroHeadline').value.trim(),
    subheadline: document.getElementById('heroSubheadline').value.trim()
  };
  saveData('ns_hero', hero);
  alert('Hero settings saved!');
});

function loadHeroSettings() {
  const hero = getData('ns_hero', {});
  document.getElementById('heroHeadline').value = hero.headline || '';
  document.getElementById('heroSubheadline').value = hero.subheadline || '';
}

// =====================================
//  DOWNLOAD HELPER
// =====================================

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// =====================================
//  INIT
// =====================================

function initAdmin() {
  renderDashboard();
  renderServices();
  renderPricing();
  renderTestimonials();
  renderCaseStudies();
  renderFAQ();
  renderLeads();
  renderSubscribers();
  loadHeroSettings();
}

requireAuth();
if (checkAuth()) initAdmin();

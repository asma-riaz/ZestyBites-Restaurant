var USE_BACKEND = true;
var API_URL = 'api.php';

var reservations = loadFromStorage();

if (!localStorage.getItem('zb_seeded')) {
  seedDemo();
  localStorage.setItem('zb_seeded', '1');
}

/* ---- DEMO SEED DATA ---- */
function seedDemo() {
  var demos = [
    { id: 1700000001000, name: 'Ayesha Siddiqui', age: '26', email: 'ayesha@gmail.com',         phone: '+92 300 1234567', gender: 'Female', guests: '3 \u2014 4 guests',        occasion: 'Birthday',        prefs: ['Extra Spicy', 'No Restrictions'],  msg: 'Please arrange a birthday cake surprise!',                                      time: '10:30 PM, 20 Jun 2026' },
    { id: 1700000002000, name: 'Hamza Malik',     age: '31', email: 'hamza.malik@outlook.com',   phone: 'N/A',             gender: 'Male',   guests: '1 \u2014 2 guests',        occasion: 'Casual Dinner',   prefs: ['No Restrictions'],                 msg: '',                                                                              time: '07:15 PM, 21 Jun 2026' },
    { id: 1700000003000, name: 'Sana Tariq',      age: '28', email: 'sana.t@live.com',           phone: '+92 321 9876543', gender: 'Female', guests: '5 \u2014 8 guests',        occasion: 'Anniversary',     prefs: ['Vegetarian', 'Gluten-Free'],       msg: 'We have a gluten allergy in the group, please ensure all dishes are safe.',     time: '01:00 PM, 22 Jun 2026' },
    { id: 1700000004000, name: 'Bilal Ahmed',     age: '45', email: 'bilal.ahmed@corp.pk',       phone: '+92 333 5556677', gender: 'Male',   guests: '9 \u2014 15 guests',       occasion: 'Business Lunch',  prefs: ['No Restrictions'],                 msg: 'Corporate team lunch, please arrange a private section if possible.',           time: '12:00 PM, 23 Jun 2026' },
    { id: 1700000005000, name: 'Fatima Zahra',    age: '23', email: 'fatima.z@yahoo.com',        phone: 'N/A',             gender: 'Female', guests: 'Private Event (16+)',      occasion: 'Wedding / Event', prefs: ['Vegetarian', 'Extra Spicy'],       msg: 'Bridal shower for 20 people, need full menu.',                                  time: '03:45 PM, 24 Jun 2026' },
    { id: 1700000006000, name: 'Usman Khan',      age: '35', email: 'usman.k@hotmail.com',       phone: '+92 312 4447788', gender: 'Male',   guests: '1 \u2014 2 guests',        occasion: 'Casual Dinner',   prefs: ['Extra Spicy'],                     msg: '',                                                                              time: '08:20 PM, 25 Jun 2026' },
    { id: 1700000007000, name: 'Zara Hussain',    age: '29', email: 'zara.h@gmail.com',          phone: '+92 345 0001122', gender: 'Female', guests: '3 \u2014 4 guests',        occasion: 'Birthday',        prefs: ['Gluten-Free', 'No Restrictions'], msg: 'One guest has a severe gluten intolerance.',                                    time: '06:00 PM, 26 Jun 2026' },
    { id: 1700000008000, name: 'Ali Raza',        age: '40', email: 'ali.raza@pk.com',           phone: 'N/A',             gender: 'Male',   guests: '5 \u2014 8 guests',        occasion: 'Anniversary',     prefs: ['No Restrictions'],                 msg: '25th wedding anniversary, please have flowers on the table.',                   time: '07:30 PM, 26 Jun 2026' }
  ];
  reservations = demos;
  persistToStorage();
}

/* ---- VALIDATION ---- */
function validate() {
  var valid = true;

  var name = document.getElementById('inp-name').value.trim();
  markField('f-name', name !== '');
  if (name === '') valid = false;

  var ageVal = document.getElementById('inp-age').value;
  if (ageVal !== '') {
    var age = parseInt(ageVal, 10);
    var ageOk = !isNaN(age) && age > 0;
    markField('f-age', ageOk);
    if (!ageOk) valid = false;
  }

  var email = document.getElementById('inp-email').value.trim();
  var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  markField('f-email', emailOk);
  if (!emailOk) valid = false;

  var gender = document.querySelector('input[name="gender"]:checked');
  markField('f-gender', !!gender);
  if (!gender) valid = false;

  var prefs = document.querySelectorAll('input[name="pref"]:checked');
  markField('f-prefs', prefs.length > 0);
  if (prefs.length === 0) valid = false;

  return valid;
}

function markField(id, isValid) {
  var el = document.getElementById(id);
  if (!el) return;
  if (isValid) { el.classList.remove('invalid'); } else { el.classList.add('invalid'); }
}

/* ---- SUBMIT ---- */
function handleSubmit() {
  if (!validate()) return;

  var prefs = Array.from(document.querySelectorAll('input[name="pref"]:checked'))
    .map(function (c) { return c.value; });

  var entry = {
    id: Date.now(),
    name:    document.getElementById('inp-name').value.trim(),
    age:     document.getElementById('inp-age').value || '\u2014',
    email:   document.getElementById('inp-email').value.trim(),
    phone:   document.getElementById('inp-phone').value.trim() || 'N/A',
    gender:  document.querySelector('input[name="gender"]:checked').value,
    guests:  document.getElementById('inp-guests').value || 'N/A',
    occasion:document.getElementById('inp-occasion').value || 'N/A',
    prefs:   prefs,
    msg:     document.getElementById('inp-msg').value.trim(),
    time:    new Date().toLocaleString('en-PK', {
               hour12: true, hour: '2-digit', minute: '2-digit',
               day: 'numeric', month: 'short', year: 'numeric'
             })
  };

  if (USE_BACKEND) { sendToBackend(entry); } else { saveLocally(entry); }
}

function sendToBackend(entry) {
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'create', data: entry })
  })
  .then(function (res) { return res.json(); })
  .then(function (data) {
    if (data.success) { entry.id = data.id; saveLocally(entry); }
    else { alert('Server error: ' + data.message); }
  })
  .catch(function () { saveLocally(entry); });
}

/* ---- STORAGE ---- */
function saveLocally(entry) {
  reservations.unshift(entry);
  persistToStorage();
  resetForm();
  showToast();
}

function loadFromStorage() {
  try {
    var raw = localStorage.getItem('zb_reservations');
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function persistToStorage() {
  try { localStorage.setItem('zb_reservations', JSON.stringify(reservations)); }
  catch (e) { console.warn('localStorage write failed', e); }
}

/* ---- RESET FORM ---- */
function resetForm() {
  ['inp-name','inp-age','inp-email','inp-phone','inp-guests','inp-occasion','inp-msg']
    .forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
  document.querySelectorAll('input[name="gender"]').forEach(function (r) { r.checked = false; });
  document.querySelectorAll('input[name="pref"]').forEach(function (c) { c.checked = false; });
  ['f-name','f-age','f-email','f-gender','f-prefs']
    .forEach(function (id) { var el = document.getElementById(id); if (el) el.classList.remove('invalid'); });
}

/* ---- TOAST ---- */
function showToast() {
  var t = document.getElementById('toast');
  if (!t) return;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 3000);
}

/* ---- UTIL ---- */
function esc(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

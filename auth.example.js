
var AUTH_USERS = [
  { username: 'admin',       password: 'YOUR_ADMIN_PASSWORD', role: 'admin', display: 'Admin' },
  { username: 'your_user1',  password: 'YOUR_PASSWORD_1',     role: 'user',  display: 'User 1' },
  { username: 'your_user2',  password: 'YOUR_PASSWORD_2',     role: 'user',  display: 'User 2' }
];

/* ---- SESSION ---- */
function authLogin(username, password) {
  var user = AUTH_USERS.find(function (u) {
    return u.username === username && u.password === password;
  });
  if (!user) return null;
  var session = { username: user.username, display: user.display, role: user.role, ts: Date.now() };
  try { sessionStorage.setItem('zb_session', JSON.stringify(session)); } catch(e) {}
  return session;
}

function authGetSession() {
  try {
    var raw = sessionStorage.getItem('zb_session');
    return raw ? JSON.parse(raw) : null;
  } catch(e) { return null; }
}

function authLogout() {
  try { sessionStorage.removeItem('zb_session'); } catch(e) {}
}

function authIsAdmin() {
  var s = authGetSession();
  return s && s.role === 'admin';
}

function authIsLoggedIn() {
  return !!authGetSession();
}

function authApplyNavbar() {
  var container = document.getElementById('authNavItem');
  if (!container) return;
  var session = authGetSession();

  if (!session) {
    container.innerHTML = '<a href="login.html" class="nav-cta nav-signin">Sign In</a>';
    return;
  }

  var dashLink = (session.role === 'admin')
    ? '<a href="dashboard.html" class="nav-dash-link">Dashboard</a>'
    : '';

  container.innerHTML =
    '<div class="nav-user-chip">' +
      '<span class="nav-avatar">' + esc2(session.display.charAt(0).toUpperCase()) + '</span>' +
      '<span class="nav-display">' + esc2(session.display) + '</span>' +
      dashLink +
      '<button class="nav-logout" onclick="authLogout();window.location.href=\'index.html\';">Logout</button>' +
    '</div>';
}

function authRequireAdmin() {
  if (!authIsAdmin()) {
    window.location.href = 'login.html?next=dashboard.html';
  }
}

function esc2(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

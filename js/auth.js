// Show Login or Signup tab
function showTab(tab) {
  const signupPanel = document.getElementById('signup-panel');
  const loginPanel = document.getElementById('login-panel');
  const tabSignup = document.getElementById('tab-signup');
  const tabLogin = document.getElementById('tab-login');

  if (tab === 'signup') {
    signupPanel.classList.remove('hidden');
    loginPanel.classList.add('hidden');
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
  } else {
    loginPanel.classList.remove('hidden');
    signupPanel.classList.add('hidden');
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
  }
}

// Sign Up Handler
function handleSignup() {
  const name = document.getElementById('su-name').value.trim();
  const email = document.getElementById('su-email').value.trim();
  const password = document.getElementById('su-password').value;
  const confirm = document.getElementById('su-confirm').value;
  const error = document.getElementById('su-error');

  if (!name || !email || !password || !confirm) {
    error.textContent = 'Please fill in all fields.';
    return;
  }
  if (!email.includes('@')) {
    error.textContent = 'Please enter a valid email.';
    return;
  }
  if (password.length < 6) {
    error.textContent = 'Password must be at least 6 characters.';
    return;
  }
  if (password !== confirm) {
    error.textContent = 'Passwords do not match.';
    return;
  }

  // Save user to localStorage
  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const exists = users.find(u => u.email === email);
  if (exists) {
    error.textContent = 'An account with this email already exists.';
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem('sc_users', JSON.stringify(users));

  // Auto login after signup
  localStorage.setItem('sc_loggedIn', JSON.stringify({ name, email }));
  window.location.href = 'home.html';
}

// Log In Handler
function handleLogin() {
  const email = document.getElementById('li-email').value.trim();
  const password = document.getElementById('li-password').value;
  const error = document.getElementById('li-error');

  if (!email || !password) {
    error.textContent = 'Please enter your email and password.';
    return;
  }

  const users = JSON.parse(localStorage.getItem('sc_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    error.textContent = 'Invalid email or password.';
    return;
  }

  localStorage.setItem('sc_loggedIn', JSON.stringify({ name: user.name, email: user.email }));
  window.location.href = 'home.html';
}

// If already logged in, redirect to home
if (localStorage.getItem('sc_loggedIn')) {
  window.location.href = 'home.html';
}

const $ = (id) => document.getElementById(id);
const auth = $('auth');
const dashboard = $('dashboard');
const forms = { login: $('login'), signup: $('signup') };

function showForm(name) {
  forms.login.hidden = name !== 'login';
  forms.signup.hidden = name !== 'signup';
  forms[name].querySelector('input').focus();
}

function openDashboard(message) {
  auth.hidden = true;
  dashboard.hidden = false;
  $('message').textContent = message;
  $('welcome').focus();
}

document.querySelectorAll('[data-show]').forEach((button) => {
  button.addEventListener('click', () => showForm(button.dataset.show));
});

forms.login.addEventListener('submit', (event) => {
  event.preventDefault();
  forms.login.reset();
  openDashboard('You are logged in.');
});

forms.signup.addEventListener('submit', (event) => {
  event.preventDefault();
  const shop = $('s-shop').value.trim() || 'your shop';
  forms.signup.reset();
  openDashboard(`Account created for ${shop}.`);
});

$('logout').addEventListener('click', () => {
  dashboard.hidden = true;
  auth.hidden = false;
  showForm('login');
});

$('demo').addEventListener('click', () => {
  openDashboard('You are using the demo account.');
});

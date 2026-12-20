// Feature 1: dark / light mode button
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', function () {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});

// Feature 2: contact form email check
const form = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  emailError.className = 'error';

  if (email === '') {
    emailError.textContent = 'Email is required.';
  } else if (!pattern.test(email)) {
    emailError.textContent = 'Please enter a valid email address.';
  } else {
    emailError.textContent = 'Thank you! Your message has been sent.';
    emailError.className = 'success';
    form.reset();
  }
});

// Feature 3: back to top button
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

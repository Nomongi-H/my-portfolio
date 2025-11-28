// script.js
document.addEventListener('DOMContentLoaded', () => {
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });

  // theme toggle (light/dark)
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  const applyTheme = (theme) => {
    if(theme === 'dark'){
      document.documentElement.style.setProperty('--bg','#0b1220');
      document.documentElement.style.setProperty('--fg','#ecf0ff');
      document.documentElement.style.setProperty('--card','#0f1724');
      document.documentElement.style.setProperty('--muted','#9aa6bf');
      themeToggle.textContent = '☀️'; // sun icon (press win key + . to see emojis)
      themeToggle.setAttribute('aria-pressed','true');
    } else {
      document.documentElement.style.setProperty('--bg','#ffffff');
      document.documentElement.style.setProperty('--fg','#0b1220');
      document.documentElement.style.setProperty('--card','#f8fafc');
      document.documentElement.style.setProperty('--muted','#6b7280');
      themeToggle.textContent = '🌙';
      themeToggle.setAttribute('aria-pressed','false');
    }
  };

  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle?.addEventListener('click', () => {
    const current = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });

  // contact form handling (no backend: simulate)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const message = data.get('message')?.toString().trim();
    if(!name || !email || !message){
      status.textContent = 'Please fill in all fields.';
      return;
    }
    // Basic email pattern check
    if(!/^\S+@\S+\.\S+$/.test(email)){
      status.textContent = 'Please enter a valid email.';
      return;
    }
    status.textContent = 'Thanks — your message was received.';
    form.reset();
    setTimeout(()=> status.textContent = '', 4000);
  });

  // Optional: wire "Live demo" and "Source" links to open new windows or to actual URLs
  document.querySelectorAll('[data-demo]').forEach(a => {
    a.addEventListener('click', (e)=> {
      e.preventDefault();
      alert('Live demo link placeholder. Replace with your deployed demo URL.');
    });
  });
  document.querySelectorAll('[data-code]').forEach(a => {
    a.addEventListener('click', (e)=> {
      e.preventDefault();
      alert('Source link placeholder. Replace with your GitHub repo URL.');
    });
  });

});

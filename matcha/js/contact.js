// Contact page: form validation and a thank-you state.

const form = $('#contact-form');
const fields = {
  name: { el: $('#c-name'), err: $('#c-name-err'), check: (v) => v.trim() ? '' : 'Please tell us your name.' },
  email: { el: $('#c-email'), err: $('#c-email-err'), check: (v) => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Please enter a valid email address.' },
  message: { el: $('#c-msg'), err: $('#c-msg-err'), check: (v) => v.trim().length >= 10 ? '' : 'Please write at least a few words (10+ characters).' },
};

function validate(f) {
  const msg = f.check(f.el.value);
  f.err.textContent = msg;
  f.el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (msg) f.el.setAttribute('aria-describedby', f.err.id); else f.el.removeAttribute('aria-describedby');
  return !msg;
}

Object.values(fields).forEach((f) => {
  f.el.addEventListener('blur', () => { if (f.el.value) validate(f); });
  f.el.addEventListener('input', () => { if (f.el.getAttribute('aria-invalid') === 'true') validate(f); });
});

$('#c-msg').addEventListener('input', (e) => { $('#c-count').textContent = e.target.value.length; });

$('#c-topic').addEventListener('change', (e) => { $('#order-field').hidden = e.target.value !== 'order'; });

// Pre-select a topic from the URL, e.g. contact.html?topic=order
const topicParam = new URLSearchParams(location.search).get('topic');
if (topicParam === 'order') { $('#c-topic').value = 'order'; $('#order-field').hidden = false; }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.values(fields).map(validate);
  if (results.includes(false)) {
    Object.values(fields).find((f) => f.el.getAttribute('aria-invalid') === 'true').el.focus();
    return;
  }
  // TODO: send the message somewhere real, e.g. Formspree, Netlify Forms or your own API:
  // fetch('https://formspree.io/f/<your-id>', { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
  $('#sent-name').textContent = fields.name.el.value.trim().split(' ')[0];
  $('#sent-email').textContent = fields.email.el.value.trim();
  form.hidden = true;
  const sent = $('#contact-sent');
  sent.hidden = false;
  sent.focus();
  form.reset();
  $('#c-count').textContent = '0';
});

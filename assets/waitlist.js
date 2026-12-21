'use strict';
// Waitlist forms: <form data-waitlist="Product name">. Sends the signup to the owner inbox through /api/chat
// (same endpoint as the site chat), so no new backend or mailing-list service is needed.
document.querySelectorAll('form[data-waitlist]').forEach(form => {
  const status = form.querySelector('[role=status]');
  const submit = form.querySelector('button[type=submit]');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = 'Please enter a valid email.'; form.email.focus(); return; }
    submit.disabled = true;
    status.textContent = 'Adding you…';
    try {
      const r = await fetch('/api/chat', {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, website: form.website.value, page: location.pathname,
          message: form.dataset.message || ('Waitlist signup: ' + form.dataset.waitlist + '. Please email me when it launches.')})});
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = form.dataset.message ? "You're in. We'll email you when the next free template goes up." : "You're on the list. We'll email you once when it launches.";
      if (window.ppTrack) try { window.ppTrack('waitlist_join', {product: form.dataset.waitlist}); } catch (_) {}
    } catch (_) {
      status.textContent = 'That did not go through. Please try again, or use the "Ask us" button.';
    } finally { submit.disabled = false; }
  });
});

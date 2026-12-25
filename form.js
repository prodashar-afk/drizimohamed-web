// GitHub Pages cannot send email, so the form opens the visitor's email app with the message filled in.
addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.querySelector('[name="Email"]')) return;
  event.preventDefault();
  event.stopImmediatePropagation();

  const value = (name) => (form.querySelector(`[name="${name}"]`)?.value || '').trim();
  const subject = `Website enquiry from ${value('Name')}`;
  const body = [
    `Name: ${value('Name')}`, `Email: ${value('Email')}`, `Company: ${value('Company')}`,
    `Shoot dates: ${value('Shoot dates')}`, '', value('Roles'),
  ].join('\n');
  location.href = `mailto:drizimohamed04@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  let note = form.querySelector('[data-form-note]');
  if (!note) {
    note = document.createElement('p');
    note.dataset.formNote = '';
    note.setAttribute('role', 'status');
    note.style.cssText = 'margin:0;width:100%;text-align:center;font:14px/1.5 Inter,system-ui,sans-serif';
    form.appendChild(note);
  }
  note.textContent = 'Your email app should open with the message ready. If it does not, write to drizimohamed04@gmail.com.';
}, true);

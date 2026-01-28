export function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const nameEl = form.querySelector('#name');
  const phoneEl = form.querySelector('#phone');
  const messageEl = form.querySelector('#message');
  function s(v) { return (v || '').replace(/\s+/g, ' ').trim(); }
  function p(v) { return (v || '').replace(/[^\d+]/g, ''); }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = s(nameEl?.value);
    const phone = p(phoneEl?.value);
    const message = s(messageEl?.value);
    if (!name || !phone) return;
    const text = encodeURIComponent(`Заявка: ${name}, телефон: ${phone}${message ? ', сообщение: ' + message : ''}`);
    const waHref = document.getElementById('contact-whatsapp')?.getAttribute('href') || '';
    const telHref = document.getElementById('contact-phone')?.getAttribute('href') || '';
    if (waHref.includes('wa.me/')) {
      const url = `${waHref}?text=${text}`;
      window.open(url, '_blank');
    } else if (telHref.startsWith('tel:')) {
      window.location.href = telHref;
    }
  });
}

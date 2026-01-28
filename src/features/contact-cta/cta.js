export function setupFloatingCTA() {
  const phone = '+79001234567';
  const wa = '79001234567';
  const tg = 'stavremont';
  document.querySelectorAll('a[href^="tel:+7XXXXXXXXXX"]').forEach(a => a.setAttribute('href', `tel:${phone}`));
  document.querySelectorAll('a[href*="wa.me/7XXXXXXXXXX"]').forEach(a => a.setAttribute('href', `https://wa.me/${wa}`));
  document.querySelectorAll('a[href*="t.me/stavremont"]').forEach(a => a.setAttribute('href', `https://t.me/${tg}`));
}

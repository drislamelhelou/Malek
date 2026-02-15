// Simple pledge form using localStorage
const form = document.getElementById('pledgeForm');
if (form) {
  const thanks = document.getElementById('thanks');
  const saved = localStorage.getItem('pledgeName');
  if (saved) {
    thanks.textContent = `Great job, ${saved}! Your pledge is saved on this device.`;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    localStorage.setItem('pledgeName', name || 'friend');
    thanks.textContent = `Shokran, ${name || 'friend'} — pledge saved!`;
    form.reset();
  });
}


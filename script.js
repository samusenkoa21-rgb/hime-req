const form = document.getElementById('applicationForm');
const statusEl = document.getElementById('status');
const submitBtn = form.querySelector('.submit-btn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const tgUsername = document.getElementById('tgUsername').value.trim();
  const application = document.getElementById('application').value.trim();

  if (!tgUsername || !application) {
    setStatus('Заполните все поля', 'err');
    return;
  }

  submitBtn.disabled = true;
  setStatus('Отправляем...', '');

  try {
    const res = await fetch('/.netlify/functions/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tgUsername, application })
    });

    const data = await res.json();

    if (res.ok && data.ok) {
      setStatus('✅ Заявка отправлена! Скоро свяжемся с вами.', 'ok');
      form.reset();
    } else {
      throw new Error(data.error || 'Ошибка отправки');
    }
  } catch (err) {
    console.error(err);
    setStatus('❌ Не удалось отправить заявку. Попробуйте позже.', 'err');
  } finally {
    submitBtn.disabled = false;
  }
});

function setStatus(text, cls) {
  statusEl.textContent = text;
  statusEl.className = 'status ' + cls;
}npm init -y
npm install express node-fetch
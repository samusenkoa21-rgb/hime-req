const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1583708761875550434/oXrjxyXHbc_8nnKwWV4iT2Bw_ai-muZGxoGn5ZzdC7Qnd5En2NcoJB10i76ICZXB0TdI';

const form = document.getElementById('applicationForm');
const statusEl = document.getElementById('status');
const submitBtn = form.querySelector('.submit-btn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const tgUsername = document.getElementById('tgUsername').value.trim().replace(/^@/, '');
  const application = document.getElementById('application').value.trim();

  if (!tgUsername || !application) {
    setStatus('Заполните все поля', 'err');
    return;
  }

  submitBtn.disabled = true;
  setStatus('Отправляем...', '');

  try {
    const payload = {
      username: 'HIME TEAM Заявки',
      embeds: [
        {
          title: '📩 Новая заявка в HIME TEAM',
          color: 0xff7a1a,
          fields: [
            { name: '👤 Telegram', value: `@${tgUsername}`, inline: true },
            { name: '📝 Заявка', value: application || '—' }
          ],
          timestamp: new Date().toISOString()
        }
      ]
    };

    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setStatus('✅ Заявка отправлена! Скоро свяжемся с вами.', 'ok');
      form.reset();
    } else {
      throw new Error('Ошибка Discord: ' + res.status);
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
}

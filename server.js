npm init -y
npm install express node-fetchconst express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));
const path = require('path');

const app = express();

// ⚠️ ЗАМЕНИТЕ НА СВОИ ЗНАЧЕНИЯ
const BOT_TOKEN = '9023118400:AAFpC6YFs-nr9DXc9zyZ9h1i3MB-_hSSegc';
const CHAT_ID   = '7518098113';

app.use(express.json());
app.use(express.static(__dirname));

app.post('/api/apply', async (req, res) => {
  const { tgUsername, application } = req.body;

  if (!tgUsername || !application) {
    return res.status(400).json({ ok: false, error: 'Не все поля заполнены' });
  }

  const text =
    `📩 *НОВАЯ ЗАЯВКА В HIME TEAM*\n\n` +
    `👤 *Telegram:* @${tgUsername.replace(/^@/, '')}\n\n` +
    `📝 *Заявка:*\n${application}`;

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: 'Markdown'
      })
    });

    const data = await response.json();

    if (!data.ok) {
      console.error('Telegram error:', data);
      return res.status(500).json({ ok: false, error: 'Ошибка Telegram' });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: 'Ошибка сервера' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started: http://localhost:${PORT}`));
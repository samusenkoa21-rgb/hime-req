exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { tgUsername, application } = JSON.parse(event.body);

  if (!tgUsername || !application) {
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: 'Не все поля заполнены' })
    };
  }

  const BOT_TOKEN = process.env.BOT_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;

  const text =
    `📩 *НОВАЯ ЗАЯВКА В HIME TEAM*\n\n` +
    `👤 *Telegram:* @${tgUsername.replace(/^@/, '')}\n\n` +
    `📝 *Заявка:*\n${application}`;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
          parse_mode: 'Markdown'
        })
      }
    );

    const data = await response.json();

    if (!data.ok) {
      return {
        statusCode: 500,
        body: JSON.stringify({ ok: false, error: 'Ошибка Telegram' })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: 'Ошибка сервера' })
    };
  }
};
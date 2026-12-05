
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const secret = process.env.WEBHOOK_SECRET;

  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) {
    console.log("SECRET MISMATCH");
    return res.status(401).send("Unauthorized");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = req.body?.message?.chat?.id;
  const message = req.body?.message?.text;

  if (!token) {
    console.log("BOT TOKEN MISSING");
    return res.status(500).send("Bot token missing");
  }

  if (message === "/start" || message?.startsWith("/start ")) {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "🎓 Welcome to UdaanIQ.in!\n\n🚀 Learn. Grow. Achieve.",
          reply_markup: {
            inline_keyboard: [[
              {
                text: "📚 Open Your Learning Platform",
                web_app: { url: "https://udaaniqin.vercel.app" }
              }
            ]]
          }
        })
      }
    );

    const result = await response.json();
    console.log("TELEGRAM RESPONSE:", result);

    if (!response.ok) {
      return res.status(502).send("Telegram sendMessage failed");
    }
  }

  return res.status(200).send("OK");
}


export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const secret = process.env.WEBHOOK_SECRET;

  if (
    !secret ||
    req.headers["x-telegram-bot-api-secret-token"] !== secret
  ) {
    return res.status(401).send("Unauthorized");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = req.body?.message?.chat?.id;
  const message = req.body?.message?.text;

  if (!token || !chatId) {
    return res.status(200).send("OK");
  }

  if (message === "/start" || message?.startsWith("/start ")) {
    const text = `🎓 Welcome to UdaanIQ.in!

Our mission is to empower everyone with technical knowledge and help them grow, learn, and move forward in the world of technology.

🚀 Learn. Grow. Achieve.

Your journey towards a brighter technological future starts here!`;

    await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "📚 Open Your Learning Platform",
                  web_app: {
                    url: "https://udaaniqin.vercel.app"
                  }
                }
              ]
            ]
          }
        })
      }
    );
  }

  return res.status(200).send("OK");
}

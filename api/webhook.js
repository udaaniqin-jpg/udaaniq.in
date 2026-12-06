
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const secret = process.env.WEBHOOK_SECRET;

  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) {
    return res.status(401).send("Unauthorized");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!token || !redisUrl || !redisToken) {
    return res.status(500).send("Missing environment variables");
  }

  const message = req.body?.message;
  const chatId = message?.chat?.id;
  const text = message?.text?.trim();
  const username = message?.from?.username || "Not set";

  if (!chatId || !text) {
    return res.status(200).send("OK");
  }

  const key = `udaaniq:registration:${chatId}`;

  async function redis(command) {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(command)
    });

    const result = await response.json();

    if (!response.ok || result.error) {
      throw new Error(result.error || "Redis request failed");
    }

    return result.result;
  }

  async function sendMessage(messageText, keyboard) {
    const body = {
      chat_id: chatId,
      text: messageText
    };

    if (keyboard) {
      body.reply_markup = keyboard;
    }

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.description || "Telegram message failed");
    }
  }

  try {
    if (text === "/start" || text.startsWith("/start ")) {
      await redis([
        "SET",
        key,
        JSON.stringify({
          step: "name",
          username
        }),
        "EX",
        86400
      ]);

      await sendMessage(
        "🎓 Welcome to UdaanIQ.in!\n\n" +
        "We are excited to welcome you to our learning community.\n\n" +
        "🚀 Our mission is to help every school student learn technology, develop new skills, and move towards a brighter future.\n\n" +
        "🤝 To join UdaanIQ.in and become a part of our learning community, please complete your student registration.\n\n" +
        "Let's get started!\n\n" +
        "📝 Please enter your full name:"
      );

      return res.status(200).send("OK");
    }

    const saved = await redis(["GET", key]);

    if (!saved) {
      await sendMessage(
        "Please type /start to begin your UdaanIQ.in registration."
      );
      return res.status(200).send("OK");
    }

    const data = JSON.parse(saved);

    if (data.step === "name") {
      data.name = text;
      data.step = "class";

      await redis([
        "SET",
        key,
        JSON.stringify(data),
        "EX",
        86400
      ]);

      await sendMessage(
        "Thank you!\n\nWhich class are you currently studying in?"
      );

    } else if (data.step === "class") {
      data.studentClass = text;
      data.step = "school";

      await redis([
        "SET",
        key,
        JSON.stringify(data),
        "EX",
        86400
      ]);

      await sendMessage(
        "Great!\n\nPlease enter the name of your school."
      );

    } else if (data.step === "school") {
      data.school = text;

      await redis([
        "SET",
        `udaaniq:student:${chatId}`,
        JSON.stringify(data),
        "EX",
        604800
      ]);

      await redis(["DEL", key]);

      await sendMessage(
        "✅ STUDENT REGISTRATION COMPLETED!\n\n" +
        "📋 Your Registration Details:\n\n" +
        `Name: ${data.name}\n` +
        `Telegram Username: ${data.username}\n` +
        `Class: ${data.studentClass}\n` +
        `School: ${data.school}\n\n` +
        "🎓 Welcome to UdaanIQ.in!\n\n" +
        "Our mission is to empower every school student with technical knowledge, practical skills, and opportunities to build a brighter future.\n\n" +
        "🚀 Learn. Explore. Grow. Achieve.\n\n" +
        "Your journey towards a smarter and more successful future starts here!",
        {
          inline_keyboard: [[
            {
              text: "📚 Open Your Learning Platform",
              web_app: {
                url: "https://udaaniqin.vercel.app"
              }
            }
          ]]
        }
      );
    }

    return res.status(200).send("OK");

  } catch (error) {
    console.error("Registration error:", error);
    return res.status(200).send("OK");
  }
}

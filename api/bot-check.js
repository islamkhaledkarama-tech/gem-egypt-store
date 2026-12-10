import { checkBotId } from "botid/server";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const verification = await checkBotId();
    // Monitor-only until BotID is enabled in the Vercel project settings;
    // without that, checkBotId flags every request, including real customers.
    return res.status(200).json({ ok: true, isBot: Boolean(verification.isBot) });
  } catch (err) {
    return res.status(200).json({ ok: true, note: "check unavailable" });
  }
}

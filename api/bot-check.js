import { checkBotId } from "botid/server";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const verification = await checkBotId();
    if (verification.isBot) {
      return res.status(403).json({ ok: false, error: "Access denied" });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(200).json({ ok: true, note: "check unavailable" });
  }
}

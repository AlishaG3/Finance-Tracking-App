export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { messages, temperature } = req.body || {};
    const model = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
    const payload = { model, messages, temperature, max_tokens: 1000 };
    if (model.startsWith("openai/gpt-oss")) payload.reasoning_effort = "low";

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await groqRes.json();
    return res.status(groqRes.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
}

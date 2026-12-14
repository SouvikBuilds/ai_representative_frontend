const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/+$/, "");

export const MAX_MESSAGE_LENGTH = 500; // mirrors backend validation

export class ChatError extends Error {
  constructor(message, kind = "server") {
    super(message);
    this.kind = kind; // "rate" | "network" | "validation" | "server" | "empty"
  }
}

/** Pings GET /health. Resolves true/false, never throws. */
export async function checkHealth(signal) {
  try {
    const res = await fetch(`${API_URL}/health`, { signal, credentials: "include" });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * POST /api/v1/chat  { message, history: [{ role, content }] }  (backend keeps the last 6 turns)
 * Backend replies: ApiResponse { data: { response: <Groq chat completion> } }
 * so the text lives at data.response.choices[0].message.content
 */
export async function sendChatMessage(message, history = [], signal) {
  const text = message.trim();
  if (!text) throw new ChatError("Please type a question first.", "validation");
  if (text.length > MAX_MESSAGE_LENGTH) {
    throw new ChatError(`Keep it under ${MAX_MESSAGE_LENGTH} characters.`, "validation");
  }

  let res;
  try {
    res = await fetch(`${API_URL}/api/v1/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ message: text, history: history.slice(-6) }),
      signal,
    });
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    throw new ChatError("Can't reach the AI right now. The server may be offline.", "network");
  }

  // Errors may come back as JSON (rate limiter) or HTML (Express default handler)
  const raw = await res.text();
  let body = null;
  try {
    body = JSON.parse(raw);
  } catch {
    /* not JSON */
  }

  if (res.status === 429) {
    throw new ChatError(
      body?.message || "Too many questions in a short time. Please try again in a few minutes.",
      "rate",
    );
  }
  if (!res.ok) {
    throw new ChatError(
      body?.message ||
        (res.status === 400
          ? "That message couldn't be processed. Try rephrasing it."
          : "The AI stumbled while thinking. Please try again."),
      "server",
    );
  }

  const completion = body?.data?.response;
  const content = completion?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new ChatError("The AI returned an empty answer. Please try again.", "empty");
  }
  return { content, model: completion?.model, usage: completion?.usage };
}

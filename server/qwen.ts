import type { Request, Response } from "express";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

type QwenResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

const DASHSCOPE_CHAT_URL =
  "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
const QWEN_MODEL = "qwen-plus";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 4_000;

const systemPrompt =
  "你是 Kin，一个安静、可信、注重隐私的私人 AI 操作系统。请使用简体中文回答，优先给出清晰、可执行的建议。不要声称已经替用户完成了外部操作；涉及发送、删除、购买、发布或修改重要数据的操作时，先说明需要用户确认。除非用户明确要求，否则不要索取敏感个人信息。";

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH
  );
}

export async function handleQwenChat(req: Request, res: Response) {
  const apiKey = process.env.DASHSCOPE_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: "通义千问尚未完成服务端配置，请先配置 API Key。",
    });
    return;
  }

  const rawMessages = (req.body as { messages?: unknown } | undefined)?.messages;
  if (
    !Array.isArray(rawMessages) ||
    rawMessages.length === 0 ||
    rawMessages.length > MAX_MESSAGES ||
    !rawMessages.every(isChatMessage)
  ) {
    res.status(400).json({ error: "对话消息格式不正确，请重试。" });
    return;
  }

  const messages = [
    { role: "system", content: systemPrompt },
    ...rawMessages.map((message) => ({
      role: message.role,
      content: message.content.trim(),
    })),
  ];

  try {
    const upstream = await fetch(DASHSCOPE_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: QWEN_MODEL,
        messages,
        temperature: 0.7,
        max_tokens: 1_200,
      }),
    });

    const payload = (await upstream.json().catch(() => null)) as QwenResponse | null;
    if (!upstream.ok) {
      console.error("DashScope request failed with status", upstream.status);
      res.status(502).json({ error: "通义千问暂时无法响应，请稍后再试。" });
      return;
    }

    const content = payload?.choices?.[0]?.message?.content?.trim();
    if (!content) {
      res.status(502).json({ error: "Kin 没有收到有效回答，请稍后再试。" });
      return;
    }

    res.json({ message: { role: "assistant", content } });
  } catch (error) {
    console.error("DashScope request error", error instanceof Error ? error.message : "unknown error");
    res.status(502).json({ error: "连接通义千问失败，请稍后再试。" });
  }
}

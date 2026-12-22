# Kin OS — The operating system that sees you

Kin OS 是一个由 React、Vite 和 Express 驱动的简体中文私人 AI 操作系统展示页，改编自 MotionSites #37 Kin 模板。页面保留原有的暗色粒子云、滚动叙事和交互式演示，并通过服务端安全代理接入阿里云通义千问。

## 开发与构建

- `pnpm dev`：启动 Vite + Express 开发服务器，默认监听 `3000`，同时提供页面、`/api/health` 和 `/api/chat`。
- `pnpm build`：构建生产客户端 `dist/public` 与服务端入口 `dist/index.js`。
- `pnpm start`：运行生产 Express 服务，默认监听 `3000`。
- `pnpm dev:static` / `pnpm build:static`：仅用于静态客户端检查；静态模式不提供真实聊天接口。
- `pnpm check` / `pnpm lint` / `pnpm test`：执行 TypeScript 检查、ESLint 和 Vitest 测试。

## 通义千问配置

服务端通过阿里云 DashScope 兼容 OpenAI 的聊天接口调用 `qwen-plus`。请在 Webdev 项目的受保护环境变量中配置 `DASHSCOPE_API_KEY`，不要把密钥写入源码、提交记录、浏览器代码或聊天消息。浏览器只请求同源 `POST /api/chat`，由 `server/qwen.ts` 完成消息校验、Kin 系统提示词注入和上游错误收敛。

接口接收以下结构：

```json
{
  "messages": [
    { "role": "user", "content": "帮我整理今天的待办" }
  ]
}
```

最多允许 12 条消息，每条最多 4,000 个字符。接口返回 `{ "message": { "role": "assistant", "content": "..." } }`；缺少配置、请求格式错误或上游不可用时，会返回不包含密钥和用户原文的简体中文错误信息。

## 项目文档

- `requirements.md`：产品需求、中文本地化、交互与安全边界。
- `architecture.md`：视觉设计、模块结构、Express 运行时与聊天 API 架构。
- `AGENTS.md`：可编辑的 Remix 规则与文件锚点。

平台登录、存储、支付和服务契约遵循 Webdev 技能中的共享参考；扩展对应能力前请先阅读相关指南。平台配置可通过 `webdev.config` 查看和维护。

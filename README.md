# Venkat's portfolio

This React/Vite portfolio includes **Venkat AI**, a responsive chat assistant that answers questions about Venkat's professional profile.

## Run locally

Requirements: Node.js 20.6 or newer.

1. Copy `.env.example` to `.env` and set `OPENAI_API_KEY` to a server-side OpenAI API key.
2. In one terminal, start the API with `npm run dev:api`.
3. In another terminal, start the website with `npm run dev`.

The Vite development server proxies `/api/chat` to the API on port 8787. The API accepts a short conversation and returns `{ "reply": "..." }`. It validates input, limits requests to 10 per client per 10 minutes, and restricts browser origins with `CORS_ORIGINS`.

## Deploy the assistant

The portfolio is a static GitHub Pages site, so it cannot host the API or keep a model key private. Deploy `server/index.js` as a separate Node.js 20.6+ service and configure `OPENAI_API_KEY`, `OPENAI_MODEL` (optional), `PORT` (optional), and `CORS_ORIGINS` on that service. Set `CORS_ORIGINS` to the exact portfolio origin, such as `https://kl-venkat.github.io`.

Set `VITE_CHAT_API_URL` to the deployed service's `/api/chat` URL when building the website, for example:

```text
VITE_CHAT_API_URL=https://your-api-host.example/api/chat
```

Only the public API URL belongs in a `VITE_` variable. Never put `OPENAI_API_KEY` in a `VITE_` variable or in website code. The assistant does not provide an education/certification claim or resume download because those details and a resume file are not currently present in the portfolio.

## Checks

- `npm run lint`
- `npm run build`
- `npm run test:api`

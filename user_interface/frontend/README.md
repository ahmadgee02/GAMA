# GAMA Frontend

[Next.js](https://nextjs.org) UI for GAMA.

**Setup and run instructions live in the root README:** [Part B: Web UI](../../README.md#part-b-web-ui-backend--frontend).

Quick start, from `user_interface/frontend`:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## ⚙️ Environment Variables (`.env`)

Copy `.env.sample` to `.env`:

```ini
NEXT_PUBLIC_API_URL="http://127.0.0.1:8000"
NEXT_PUBLIC_SOCKET_URL="ws://127.0.0.1:8000"
```

## 🗂️ Project Structure

```bash
frontend/
├── public/
├── app/
│   ├── agents/
│   │   └── page.tsx
│   ├── components
│   │   ├── chat
│   │   ├── common
│   │   ├── intentextExamples
│   │   ├── ModeSelection
│   │   ├── Prompts
│   │   └── users
│   ├── games/
│   │   └── page.tsx
│   ├── hooks/
│   │   └── WebSocketHook.ts
│   ├── incontext-examples/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── prompt/
│   │   └── page.tsx
│   ├── users/
│   │   └── page.tsx
│   ├── services/
│   │   ├── core/
│   │   │   └── HttpService.tsx
│   │   ├── AgentService.tsx
│   │   ├── AuthService.tsx
│   │   ├── IncontextExampleService.ts
│   │   ├── PromptService.ts
│   │   └── UserService.tsx
│   ├── store
│   │   ├── redux
│   │   │   ├── authSlice.ts
│   │   │   ├── chatSlice.ts
│   │   │   ├── errorSlice.ts
│   │   │   └── pageSlice.ts
│   │   ├── auth.ts
│   │   ├── hooks.ts
│   │   ├── index.ts
│   │   └── rootReducer.ts
│   ├── utils
│   │   ├── Contants.ts
│   │   └── index.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── StoreProvider.tsx
├── .env
├── .env.sample
├── .gitignore
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

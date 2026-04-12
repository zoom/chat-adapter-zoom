# chat-adapter-zoom — Session Context

## What This Is

A standalone npm package: `chat-adapter-zoom` — a Zoom Team Chat adapter for the [vercel/chat SDK](https://github.com/vercel/chat).

This repo was created after the original PR (vercel/chat#360) was redirected to the vendor-official path. Zoom owns and maintains this adapter.

---

## Background

- Full adapter was built inside the `vercel/chat` monorepo
- PR opened at https://github.com/vercel/chat/pull/360
- Maintainers asked for a vendor-official adapter instead of first-party merge
- Vendor-official requirements: Zoom-owned repo, npm publish, Zoom docs page, announcement
- This repo (`chat-adapter-zoom`) is the new home

---

## What's Already Built (in vercel-chat-sdk/)

The `vercel-chat-sdk/` folder is a backup of the full vercel/chat monorepo with all the Zoom adapter work. It is gitignored.

**The adapter lives at:** `vercel-chat-sdk/packages/adapter-zoom/`

### What works:
- Webhook verification (CRC challenge + HMAC-SHA256, timing-safe)
- Inbound: `bot_notification` and `team_chat.app_mention` events → normalized SDK Message
- Outbound: `thread.post()`, `thread.edit()`, `thread.delete()` via `/v2/im/chat/messages`
- `ZoomFormatConverter`: bidirectional Zoom markdown ↔ mdast (7 token types)
- Emoji rendering (Unicode via `convertEmojiPlaceholders`)
- Styled content body (per-segment bold/italic via Zoom `style` object)
- `isDM()` method, `isMention: true` on all bot interactions
- `user_jid` included in all outbound requests
- `startTyping()` is a silent no-op (Zoom has no typing indicator API)
- 53 unit tests + integration replay tests passing
- `pnpm validate` — 17/17 tasks pass

### Key files to copy:
```
vercel-chat-sdk/packages/adapter-zoom/src/index.ts       ← ZoomAdapter class
vercel-chat-sdk/packages/adapter-zoom/src/markdown.ts    ← ZoomFormatConverter
vercel-chat-sdk/packages/adapter-zoom/src/types.ts       ← type definitions
vercel-chat-sdk/packages/adapter-zoom/src/index.test.ts  ← unit tests
vercel-chat-sdk/packages/adapter-zoom/README.md          ← full setup docs
vercel-chat-sdk/packages/adapter-zoom/tsup.config.ts
vercel-chat-sdk/packages/adapter-zoom/tsconfig.json
vercel-chat-sdk/packages/adapter-zoom/vitest.config.ts

vercel-chat-sdk/packages/integration-tests/src/replay-zoom.test.ts
vercel-chat-sdk/packages/integration-tests/src/zoom-utils.ts
vercel-chat-sdk/packages/integration-tests/fixtures/replay/zoom/zoom.json

vercel-chat-sdk/examples/nextjs-chat/src/lib/adapters.ts     ← Zoom wired in
vercel-chat-sdk/examples/nextjs-chat/src/lib/bot.tsx         ← bot handlers
vercel-chat-sdk/examples/nextjs-chat/src/app/api/zoom/       ← OAuth callback route
vercel-chat-sdk/examples/nextjs-chat/zoom-app-manifest.json  ← Marketplace manifest
```

---

## Target Repo Structure

```
chat-adapter-zoom/
├── src/
│   ├── index.ts          ← copy from vercel-chat-sdk/packages/adapter-zoom/src/
│   ├── markdown.ts
│   └── types.ts
├── test/
│   ├── unit/
│   │   └── index.test.ts
│   └── integration/
│       ├── replay-zoom.test.ts
│       ├── zoom-utils.ts
│       └── fixtures/
│           └── zoom.json
├── examples/
│   └── nextjs/           ← stripped-down Next.js app (Zoom only, no Slack/Teams noise)
│       ├── src/
│       │   ├── app/api/webhooks/zoom/route.ts
│       │   ├── app/api/zoom/oauth/callback/route.ts
│       │   └── lib/bot.tsx
│       ├── package.json
│       ├── .env.example
│       └── README.md
├── dist/                 ← generated (gitignored)
├── package.json          ← name: "chat-adapter-zoom", chat as peerDep
├── tsconfig.json
├── tsup.config.ts
├── vitest.config.ts
├── README.md             ← copy from vercel-chat-sdk/packages/adapter-zoom/README.md
├── CHANGELOG.md
├── LICENSE
├── .gitignore
├── .github/
│   └── workflows/
│       ├── ci.yml        ← test on PR
│       └── release.yml   ← publish to npm on tag
└── vercel-chat-sdk/      ← GITIGNORED — backup of full monorepo
```

---

## Key Decisions Made

| Decision | Choice | Reason |
|----------|--------|--------|
| npm package name | `chat-adapter-zoom` | Unscoped, `@chat-adapter/` is Vercel-reserved |
| API endpoint (send) | `POST /v2/im/chat/messages` | Only endpoint that accepts `client_credentials` token |
| API endpoint (edit) | `PUT /v2/im/chat/messages/{id}` | Verified against @zoom/rivet source |
| API endpoint (delete) | `DELETE /v2/im/chat/messages/{id}` | Same — with `robot_jid`+`account_id` as query params |
| Auth grant type | `client_credentials` | General App with Team Chat Subscription |
| isMention | Always `true` on `bot_notification` | Zoom has no separate @mention event |
| startTyping | Silent no-op | Zoom has no typing indicator API |
| thread subscription | Not supported | Zoom provides no thread context in bot_notification |

---

## Known Platform Limitations (Cannot Fix)

1. **Thread subscription** — no `reply_to`/`parent_message_id` in `bot_notification`
2. **DM thread replies** — `chat_message.replied` never fires for 1:1 DMs
3. **Typing indicators** — no API exists
4. **@mention event** — `team_chat.app_mention` does not exist; needs to be created by Zoom
5. **Markdown in bot messages** — possible bug, `is_markdown_support: true` has no effect

## Platform Gap doc for Venkata:
https://dg01docs.zoom.us/doc/0BY0G2pGRNyxvrfR--qRtA

---

## Known TODOs (Implementable)

1. `renderCard()` not overridden — bold stripped in card text
2. App Card format — buttons/dropdowns not implemented (interactive events)
3. `bot_installed` event not handled

---

## Zoom Marketplace App Setup (for local testing)

Credentials in: `vercel-chat-sdk/examples/nextjs-chat/.env.local` (gitignored)

App type: General App (Admin-managed)
- Bot JID from: Surface → Team Chat Subscription
- Secret Token from: Features → Access → Token
- Bot Endpoint URL: `https://<ngrok>/api/webhooks/zoom`
- OAuth Redirect: `https://<ngrok>/api/zoom/oauth/callback`
- Scope: `imchat:bot`

---

## First Tasks for This Session

1. Scaffold `src/`, `test/`, `examples/nextjs/` by copying from `vercel-chat-sdk/`
2. Create `package.json` with correct deps (chat as peerDep, not workspace:*)
3. Update imports to use npm package versions instead of workspace paths
4. Set up `tsup.config.ts`, `tsconfig.json`, `vitest.config.ts`
5. Verify `pnpm test` passes in standalone mode
6. Strip down `examples/nextjs/` to Zoom-only (remove Slack/Teams/Discord)
7. Set up GitHub Actions CI

---

## References

- Original PR: https://github.com/vercel/chat/pull/360
- Zoom fork (feat/zoom-adapter branch): https://github.com/zoom/vercel-chat/tree/feat/zoom-adapter
- vercel/chat vendor-official guide: https://chat-sdk.dev/docs/contributing/building
- Vendor-official path plan doc: https://dg01docs.zoom.us/doc/IecoOP-YSfiTGVm0mLVjqw
- @zoom/rivet SDK (reference): https://github.com/zoom/rivet-javascript

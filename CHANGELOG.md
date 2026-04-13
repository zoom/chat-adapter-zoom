# Changelog

## 0.1.0

### Initial Release

- Webhook verification (CRC challenge + HMAC-SHA256, timing-safe)
- Inbound: `bot_notification` and `team_chat.app_mention` events → normalized SDK `Message`
- Outbound: `thread.post()`, `thread.edit()`, `thread.delete()` via `/v2/im/chat/messages`
- `ZoomFormatConverter`: bidirectional Zoom markdown ↔ mdast (7 token types)
- Emoji rendering (Unicode via `convertEmojiPlaceholders`)
- Styled content body (per-segment bold/italic via Zoom `style` object)
- `isDM()` method, `isMention: true` on all bot interactions
- `user_jid` included in all outbound requests
- `startTyping()` is a silent no-op (Zoom has no typing indicator API)

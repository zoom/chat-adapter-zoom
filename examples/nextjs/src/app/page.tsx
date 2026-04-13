export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>chat-adapter-zoom example</h1>
      <p>Zoom Team Chat bot powered by <code>chat-adapter-zoom</code>.</p>

      <h2>Webhook Endpoint</h2>
      <ul>
        <li><code>POST /api/webhooks/zoom</code> — Zoom bot events (bot_notification, team_chat.app_mention)</li>
        <li><code>GET /api/zoom/oauth/callback</code> — OAuth installation callback</li>
      </ul>

      <h2>Required Environment Variables</h2>
      <pre>{`ZOOM_CLIENT_ID=...
ZOOM_CLIENT_SECRET=...
ZOOM_ACCOUNT_ID=...
ZOOM_ROBOT_JID=...@xmpp.zoom.us
ZOOM_WEBHOOK_SECRET_TOKEN=...`}</pre>

      <h2>Zoom Marketplace Setup</h2>
      <ol>
        <li>Set Bot Endpoint URL to <code>https://&lt;ngrok&gt;/api/webhooks/zoom</code></li>
        <li>Set OAuth Redirect URL to <code>https://&lt;ngrok&gt;/api/zoom/oauth/callback</code></li>
        <li>Subscribe to events: <code>bot_notification</code>, <code>team_chat.app_mention</code></li>
      </ol>
    </main>
  );
}

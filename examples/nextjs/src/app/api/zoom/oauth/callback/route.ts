export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return new Response("Missing authorization code", { status: 400 });
  }

  const clientId = process.env.ZOOM_CLIENT_ID;
  const clientSecret = process.env.ZOOM_CLIENT_SECRET;
  const redirectUri =
    process.env.ZOOM_OAUTH_REDIRECT_URI ??
    `${url.origin}/api/zoom/oauth/callback`;

  if (!(clientId && clientSecret)) {
    return new Response("Zoom credentials not configured", { status: 500 });
  }

  const tokenUrl = new URL("https://zoom.us/oauth/token");
  tokenUrl.searchParams.set("grant_type", "authorization_code");
  tokenUrl.searchParams.set("code", code);
  tokenUrl.searchParams.set("redirect_uri", redirectUri);

  const response = await fetch(tokenUrl.toString(), {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("[zoom/oauth/callback] Token exchange failed:", data);
    return new Response(`OAuth failed: ${data.reason ?? "unknown error"}`, {
      status: 400,
    });
  }

  console.log("[zoom/oauth/callback] Installation complete:", {
    scope: data.scope,
    token_type: data.token_type,
  });

  return new Response(
    "Zoom Chat Bot installed successfully! You can close this tab and start chatting with the bot in Zoom Team Chat."
  );
}

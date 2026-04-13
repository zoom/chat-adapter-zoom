import { after } from "next/server";
import { bot } from "@/lib/bot";

export async function POST(request: Request): Promise<Response> {
  return bot.webhooks.zoom(request, {
    waitUntil: (task) => after(() => task),
  });
}

// GET handler for URL validation health check (Zoom CRC uses POST, not GET)
export async function GET(): Promise<Response> {
  return new Response("Zoom webhook endpoint is active", { status: 200 });
}

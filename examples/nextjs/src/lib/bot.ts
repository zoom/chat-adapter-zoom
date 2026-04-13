import { createMemoryState } from "@chat-adapter/state-memory";
import { Chat } from "chat";
import { createZoomAdapter } from "chat-adapter-zoom";

const state = createMemoryState();

const zoomAdapter = createZoomAdapter();

export const bot = new Chat({
  userName: process.env.ZOOM_BOT_USERNAME ?? "zoom-bot",
  adapters: { zoom: zoomAdapter },
  state,
  logger: "info",
});

// Handle new @mentions — subscribe to the thread and reply
bot.onNewMention(async (thread, message) => {
  await thread.subscribe();
  await thread.post(
    `Hi ${message.author.userName}! I'm listening to this thread now. Say anything and I'll echo it back.`
  );
});

// Echo messages in subscribed threads
bot.onSubscribedMessage(async (thread, message) => {
  if (!message.isMention) {
    return;
  }
  await thread.post(`You said: ${message.text}`);
});

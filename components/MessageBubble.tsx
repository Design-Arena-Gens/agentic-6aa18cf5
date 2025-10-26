import type { ConversationMessage } from "@/types";

interface MessageBubbleProps {
  message: ConversationMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAgent = message.sender === "agent";
  const bubbleClass = isAgent ? "bubble bubble--agent" : "bubble bubble--user";

  return (
    <div className={bubbleClass} data-role={message.sender}>
      <div className="bubble__meta">
        <span>{isAgent ? "Aurora Agent" : "Customer"}</span>
        <time>{new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
      </div>
      <p>{message.text}</p>
      {isAgent && message.classification ? (
        <span className="bubble__tag">{message.classification}</span>
      ) : null}
    </div>
  );
}

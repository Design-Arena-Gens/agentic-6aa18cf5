"use client";

import { FormEvent, useState } from "react";
import type { ConversationMessage } from "@/types";
import { MessageBubble } from "./MessageBubble";

interface ConversationSimulatorProps {
  messages: ConversationMessage[];
  onSend: (message: string) => Promise<void>;
  onReset: () => void;
  isLoading: boolean;
}

export function ConversationSimulator({
  messages,
  onSend,
  onReset,
  isLoading
}: ConversationSimulatorProps) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) {
      setError("Enter a message before sending");
      return;
    }
    setError(null);
    const messageToSend = draft.trim();
    setDraft("");
    await onSend(messageToSend);
  };

  return (
    <section className="panel panel--accent">
      <header className="panel__header">
        <div>
          <h2>WhatsApp Conversation Lab</h2>
          <p>Test drive the agent before you connect it to live WhatsApp numbers.</p>
        </div>
        <button type="button" className="text-button" onClick={onReset}>
          Reset conversation
        </button>
      </header>

      <div className="conversation">
        <div className="conversation__history">
          {messages.length === 0 ? (
            <div className="conversation__empty">
              <p>Start the chat by sending a customer message.</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))
          )}
        </div>

        <form className="composer" onSubmit={handleSubmit}>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a customer question..."
            rows={3}
            disabled={isLoading}
          />
          {error ? <span className="composer__error">{error}</span> : null}
          <div className="composer__actions">
            <button
              type="submit"
              className="primary-button"
              disabled={isLoading}
            >
              {isLoading ? "Thinking..." : "Send as customer"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

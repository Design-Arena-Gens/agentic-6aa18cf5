"use client";

import { useState } from "react";
import { BusinessProfile, ConversationMessage } from "@/types";
import { getDefaultBusinessProfile } from "@/lib/agent";
import { BusinessProfileForm } from "@/components/BusinessProfileForm";
import { ConversationSimulator } from "@/components/ConversationSimulator";
import { AgentInsights } from "@/components/AgentInsights";

type AlertState = { type: "error" | "success"; message: string } | null;

const createMessage = (
  sender: ConversationMessage["sender"],
  text: string,
  classification?: string
): ConversationMessage => ({
  id:
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2),
  sender,
  text,
  timestamp: new Date().toISOString(),
  classification
});

export default function HomePage() {
  const [profile, setProfile] = useState<BusinessProfile>(
    () => getDefaultBusinessProfile()
  );
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState>(null);

  const handleSend = async (text: string) => {
    const customerMessage = createMessage("customer", text);
    const nextHistory = [...messages, customerMessage];
    setMessages(nextHistory);
    setIsLoading(true);
    setAlert(null);

    try {
      const response = await fetch("/api/respond", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          history: nextHistory,
          profile
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate response");
      }

      const agentPayload: { text: string; classification: string } =
        await response.json();

      const agentMessage = createMessage(
        "agent",
        agentPayload.text,
        agentPayload.classification
      );

      setMessages([...nextHistory, agentMessage]);
    } catch (error) {
      console.error(error);
      setAlert({
        type: "error",
        message:
          "We couldn't reach the agent service. Please try again in a moment."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setAlert(null);
  };

  return (
    <main className="shell">
      <header className="hero">
        <div>
          <p className="hero__badge">WhatsApp CX Automation</p>
          <h1>Launch an AI agent that speaks like your best representative.</h1>
          <p className="hero__subtitle">
            Configure brand knowledge, tone, fail-safes, then stress test the
            assistant in a safe workspace before plugging into the WhatsApp
            Business Platform.
          </p>
        </div>
      </header>

      {alert ? (
        <div className={`alert alert--${alert.type}`} role="status">
          {alert.message}
        </div>
      ) : null}

      <div className="grid">
        <div className="grid__column">
          <BusinessProfileForm profile={profile} onChange={setProfile} />
          <AgentInsights profile={profile} messages={messages} />
        </div>
        <div className="grid__column">
          <ConversationSimulator
            messages={messages}
            onSend={handleSend}
            isLoading={isLoading}
            onReset={handleReset}
          />
        </div>
      </div>
    </main>
  );
}

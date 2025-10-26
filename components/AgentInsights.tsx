import type { BusinessProfile, ConversationMessage } from "@/types";

interface AgentInsightsProps {
  profile: BusinessProfile;
  messages: ConversationMessage[];
}

const suggestionsByTone: Record<BusinessProfile["tone"], string> = {
  friendly: "Consider adding a welcome offer to delight first-time enquiries.",
  professional: "Double-check compliance scripts for regulated industries.",
  enthusiastic: "Ensure follow-up cadences are in place for leads captured.",
  concise: "Map out templated responses for the top 5 intents to keep replies crisp."
};

export function AgentInsights({ profile, messages }: AgentInsightsProps) {
  const agentMessages = messages.filter((message) => message.sender === "agent");
  const classificationBreakdown = agentMessages.reduce<Record<string, number>>(
    (acc, message) => {
      if (message.classification) {
        acc[message.classification] = (acc[message.classification] ?? 0) + 1;
      }
      return acc;
    },
    {}
  );

  const topIntent = Object.entries(classificationBreakdown).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0];

  return (
    <section className="panel">
      <header className="panel__header">
        <div>
          <h2>Agent Insights</h2>
          <p>Monitor how the agent responds across intents and tone.</p>
        </div>
      </header>
      <div className="panel__content insight-grid">
        <div className="insight-card">
          <span className="insight-card__label">Tone preset</span>
          <strong className="insight-card__value">{profile.tone}</strong>
          <p className="insight-card__hint">{suggestionsByTone[profile.tone]}</p>
        </div>
        <div className="insight-card">
          <span className="insight-card__label">FAQs configured</span>
          <strong className="insight-card__value">{profile.faqs.length}</strong>
          <p className="insight-card__hint">
            Keep FAQs concise so the agent can match them quickly.
          </p>
        </div>
        <div className="insight-card">
          <span className="insight-card__label">Top intent detected</span>
          <strong className="insight-card__value">{topIntent ?? "–"}</strong>
          <p className="insight-card__hint">
            Refine responses for your most common conversation paths.
          </p>
        </div>
      </div>
    </section>
  );
}

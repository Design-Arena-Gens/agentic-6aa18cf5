import { describe, expect, it } from "vitest";
import { generateAgentResponse, getDefaultBusinessProfile } from "@/lib/agent";
import type { ConversationMessage } from "@/types";

const createMessage = (
  sender: "agent" | "customer",
  text: string,
  classification?: string
): ConversationMessage => ({
  id: `id-${Math.random()}`,
  sender,
  text,
  classification,
  timestamp: new Date().toISOString()
});

describe("generateAgentResponse", () => {
  it("greets customers on first contact", () => {
    const profile = getDefaultBusinessProfile();

    const history = [createMessage("customer", "Hi there")];
    const response = generateAgentResponse(history, profile);

    expect(response.classification).toBe("greeting");
    expect(response.text.toLowerCase()).toContain("thanks for reaching out");
  });

  it("shares opening hours when customers ask", () => {
    const profile = getDefaultBusinessProfile();
    const history = [createMessage("customer", "What time do you open tomorrow?")];

    const response = generateAgentResponse(history, profile);

    expect(response.classification).toBe("hours");
    expect(response.text).toContain(profile.hours);
  });

  it("escalates when a customer explicitly asks for a human", () => {
    const profile = getDefaultBusinessProfile();
    const history = [
      createMessage(
        "customer",
        "I'm upset and want to speak to a human representative now"
      )
    ];

    const response = generateAgentResponse(history, profile);

    expect(response.classification).toBe("escalation");
    expect(response.text).toContain(profile.escalationContact.name);
  });

  it("answers FAQs when it finds a match", () => {
    const profile = getDefaultBusinessProfile();
    const history = [
      createMessage("customer", "Hey, do you offer gift cards for treatments?")
    ];

    const response = generateAgentResponse(history, profile);

    expect(response.classification).toBe("faq");
    expect(response.text).toContain("gift cards");
  });

  it("falls back to general information when intent is unknown", () => {
    const profile = getDefaultBusinessProfile();
    const history = [createMessage("customer", "Tell me more")];

    const response = generateAgentResponse(history, profile);

    expect(response.classification).toBe("general");
    expect(response.text.toLowerCase()).toContain("how can i assist");
  });
});

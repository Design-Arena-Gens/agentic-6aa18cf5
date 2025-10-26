export type TonePreset = "friendly" | "professional" | "enthusiastic" | "concise";

export interface BusinessProfile {
  businessName: string;
  description: string;
  primaryServices: string[];
  hours: string;
  location: string;
  tone: TonePreset;
  faqs: Array<{ question: string; answer: string }>;
  escalationContact: {
    name: string;
    phone: string;
    email: string;
  };
}

export type MessageSender = "customer" | "agent";

export interface ConversationMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  classification?: string;
}

export interface AgentResponse {
  text: string;
  classification: string;
}

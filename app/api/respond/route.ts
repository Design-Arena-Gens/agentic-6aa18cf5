import { NextResponse } from "next/server";
import { generateAgentResponse } from "@/lib/agent";
import type { BusinessProfile, ConversationMessage } from "@/types";

interface RequestPayload {
  history: ConversationMessage[];
  profile: BusinessProfile;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as RequestPayload;

    if (!payload?.profile || !Array.isArray(payload.history)) {
      return NextResponse.json(
        { error: "Invalid payload" },
        { status: 400 }
      );
    }

    const response = generateAgentResponse(payload.history, payload.profile);

    return NextResponse.json(response);
  } catch (error) {
    console.error("Failed to generate agent response", error);
    return NextResponse.json(
      { error: "Unable to generate agent response" },
      { status: 500 }
    );
  }
}

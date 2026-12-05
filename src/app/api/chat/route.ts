import { NextRequest, NextResponse } from "next/server";
import { agents } from "@/lib/agents";
import {
  gateAiRequest,
  gateBlockResponse,
  refundCredit,
  type AiGate,
} from "@/lib/credits";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Simulated AI responses based on the agent's expertise
function generateResponse(agentId: string, messages: ChatMessage[]): string {
  const agent = agents.find((a) => a.id === agentId);
  const lastMessage = messages[messages.length - 1]?.content || "";

  if (!agent) {
    return "I'm not sure which agent you're looking for. Please try again.";
  }

  const responses: Record<string, string[]> = {
    "script-coverage": [
      `# Script Coverage Report\n\nBased on your request, here's my analysis:\n\n## Overview\nThe script presents compelling narrative elements with strong character development opportunities.\n\n## Key Findings\n- **Structure**: The three-act structure is well-defined with clear turning points\n- **Characters**: Primary characters show meaningful arcs with growth potential\n- **Dialogue**: Natural and character-specific, drives plot forward effectively\n- **Budget Consideration**: Mid-range production budget recommended based on location and VFX requirements\n\n## Recommendations\n1. Strengthen the second act transition with a clearer midpoint reversal\n2. Consider consolidating supporting characters to streamline the narrative\n3. The third act climax would benefit from higher stakes established earlier\n\n## Comparable Titles\n- Similar tone and scope to recent successful projects in this genre\n\nWould you like me to dive deeper into any specific aspect of the coverage?`,
      `Great question about script coverage! Here are the key elements I analyze:\n\n1. **Logline Development** — A clear, concise one-sentence summary\n2. **Synopsis** — Full narrative breakdown\n3. **Character Analysis** — Arcs, motivations, relationships\n4. **Scene Breakdown** — Setting, action, emotional beat per scene\n5. **Budget Estimation** — Location, VFX, cast size considerations\n6. **Market Analysis** — Genre trends, comparable titles, audience\n\nShare your script or describe it, and I'll generate a professional coverage report for you!`,
    ],
    "premiere-pro": [
      `# Adobe Premiere Pro — Quick Guide\n\nHere's a step-by-step approach for your question:\n\n## Workflow Tips\n\n**Proxy Workflow for 4K:**\n1. Go to **File > Project Settings > Ingest Settings**\n2. Enable **Ingest** and select **Create Proxies**\n3. Choose proxy preset (1280x720 H.264 recommended)\n4. Click **Ingest Settings** to configure destination folder\n5. Import your media — proxies generate automatically\n\n**Toggle Proxies:**\n- Click the **Toggle Proxy** button in the Program Monitor\n- Or use shortcut: **⌥+⌘+P** (Mac) / **Alt+Ctrl+P** (Win)\n\n**Lumetri Color Grading:**\n1. Open **Lumetri Color** panel (Window > Lumetri Color)\n2. Start with **Basic Correction** — adjust exposure, contrast, whites/blacks\n3. Move to **Creative** — apply LUTs and creative looks\n4. Use **Curves** for fine-tuned control\n5. **HSL Secondary** for selective color adjustments\n\nNeed more details on any of these workflows?`,
      `# Premiere Pro Tips\n\nHere are some essential shortcuts and techniques:\n\n## Must-Know Shortcuts\n| Action | Mac | Windows |\n|--------|-----|----------|\n| Razor Tool | C | C |\n| Ripple Delete | ⌘+⌫ | Ctrl+⌫ |\n| Add Edit | ⌘+K | Ctrl+K |\n| Speed Ramp | Right-click > Speed | Same |\n\n## Performance Optimization\n- **Render In to Out** frequently for smoother playback\n- Use **GPU acceleration** (Project Settings > General)\n- Set **Playback Resolution** to 1/2 or 1/4 for 4K\n- Close unused panels to free up RAM\n\nWhat specific Premiere Pro feature would you like help with?`,
    ],
    "davinci-resolve": [
      `# DaVinci Resolve 17 — Guide\n\nLet me walk you through the key workflow:\n\n## Color Page — Node-Based Grading\n\n**Understanding Nodes:**\n- Think of nodes as layers, but more powerful — they're like a flowchart of adjustments\n- **Serial nodes** apply one after another (left to right)\n- **Parallel nodes** apply simultaneously\n- **Layer nodes** work like Photoshop layers\n\n**Basic Grading Workflow:**\n1. Start with a **Primary Grade** node — balance the shot\n2. Use the **Color Wheels** (Lift/Gamma/Gain) for overall balance\n3. Add a **Secondary Node** for targeted adjustments\n4. Use **Power Windows** + **Tracking** for isolated corrections\n5. Add a **Look Node** for creative styling\n\n**Fairlight Audio:**\n- Navigate to the **Fairlight** page\n- Use the **Mixer** panel to adjust levels\n- Apply **EQ** and **Dynamics** per track\n- Use **Noise Reduction** plugins for clean audio\n\n## Fusion VFX\n- **Nodes** connect to build composites\n- Start with **MediaIn** → add effects → **MediaOut**\n\nWhich page would you like to explore further?`,
      `# DaVinci Resolve 17 Basics\n\n## The 7 Pages of DaVinci Resolve:\n\n1. **Media** — Import, manage, and organize footage\n2. **Cut** — Quick assembly editing (simplified)\n3. **Edit** — Full-featured editing timeline\n4. **Fusion** — Node-based visual effects & compositing\n5. **Color** — Industry-leading color grading\n6. **Fairlight** — Professional audio post-production\n7. **Deliver** — Export & render settings\n\n## Getting Started:\n- Create a new project and import media on the **Media** page\n- Use **Cut** page for quick rough cuts\n- Switch to **Edit** for detailed work\n- Jump to **Color** when ready to grade\n\nWhat would you like to learn about first?`,
    ],
    "filmmaker-meetup": [
      `# Filmmaker Community Events\n\nHere's what I found for you:\n\n## 🎬 Upcoming Meetups\n\n**1. Indie Filmmakers Monthly Meetup**\n- 📍 Major cities nationwide\n- 📅 First Wednesday of each month\n- 🎟 Free to attend\n- Topics: Networking, short film screenings, gear demos\n\n**2. Video Creators Workshop**\n- 📍 Online + Local chapters\n- 📅 Weekly sessions\n- Topics: Editing tips, color grading, sound design\n\n## 🎥 Film Festivals (Upcoming)\n- **Sundance** — January, Park City UT\n- **SXSW Film** — March, Austin TX\n- **Cannes** — May, France\n- **TIFF** — September, Toronto\n\n## 🤝 Networking Tips\n1. Bring business cards or have a QR code to your reel\n2. Join online communities (Reddit r/filmmakers, Discord servers)\n3. Volunteer at local film events\n4. Share your work on Vimeo Staff Picks\n\nWould you like me to find events in a specific city or for a specific topic?`,
      `# Connecting Filmmakers Worldwide\n\n## Online Communities\n- **r/filmmakers** — 500K+ members, great for Q&A\n- **Film Subreddit Network** — Multiple genre-specific subs\n- **Filmmaker Discord Servers** — Real-time collaboration\n- **Stage 32** — Professional networking platform\n- **Mandy.com** — Find crew and collaborators\n\n## Collaboration Opportunities\n- **Crew Calls** — Find positions on indie films\n- **Actor Searches** — Connect with talent\n- **Equipment Shares** — Community gear sharing\n- **Test Screenings** — Get feedback on your work\n\nWhat type of collaboration or event are you looking for?`,
    ],
    "pdf-buddy": [
      `# PDF Document Analysis\n\nI can help you work with the following reference documents:\n\n## Available Documents\n\n### Adobe Premiere Pro Manuals (3 Parts)\n- **Part 1** — Interface, basic editing, project setup\n- **Part 2** — Advanced editing, multi-cam, audio workflows\n- **Part 3** — Color grading, effects, export/delivery\n\n### DaVinci Resolve 17 Beginner's Guide\n- Complete guide covering all 7 pages\n- Color grading, Fairlight audio, Fusion VFX\n\n## How I Can Help\n- 📋 **Summarize** any section or chapter\n- 🔍 **Search** for specific topics or features\n- ❓ **Answer questions** about any workflow\n- 📊 **Compare** features between software\n- 💡 **Find step-by-step instructions** for any task\n\nWhich document would you like to explore? Just ask a question and I'll find the answer!`,
      `# Document Q&A\n\nBased on the reference materials, here's what I found:\n\n## Key Information\n\nThe manuals cover comprehensive workflows for both Adobe Premiere Pro and DaVinci Resolve 17. Here are some highlights:\n\n### Adobe Premiere Pro Highlights\n- **Lumetri Color Panel** — Scopes, curves, HSL secondary\n- **Multi-Cam Editing** — Sync by timecode, audio, or markers\n- **Dynamic Link** — Seamless integration with After Effects\n- **Proxy Workflow** — Automatic proxy generation and toggling\n\n### DaVinci Resolve 17 Highlights\n- **Node-Based Color Grading** — Serial, parallel, and layer nodes\n- **Fairlight Audio** — Professional audio post-production\n- **Fusion VFX** — Node-based compositing\n- **Deliver Page** — Multiple render outputs and formats\n\nAsk me anything specific about these topics and I'll provide detailed answers with references!`,
    ],
  };

  const agentResponses = responses[agentId] || [
    `Thanks for your message! I'm ${agent.name}, and I'm here to help with ${agent.description.toLowerCase()}. How can I assist you today?`,
  ];

  // Pick a response based on the number of messages to alternate
  const idx = messages.length % agentResponses.length;
  return agentResponses[idx];
}

export async function POST(request: NextRequest) {
  let gate: AiGate = { status: "disabled" };
  try {
    const body = await request.json();
    const { agentId, messages } = body as { agentId: string; messages: ChatMessage[] };

    if (!agentId || !messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Missing required fields: agentId, messages" },
        { status: 400 }
      );
    }

    const agent = agents.find((a) => a.id === agentId);
    if (!agent) {
      return NextResponse.json({ error: "Invalid agent ID" }, { status: 400 });
    }

    // Credit gate: 1 credit per AI chat action. Returns 402 with no
    // valid license key / balance; the credit is refunded on AI error.
    gate = await gateAiRequest(request);
    const blocked = gateBlockResponse(gate);
    if (blocked) return blocked;

    // Generate AI response
    const response = generateResponse(agentId, messages);

    // Simulate a small delay for realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({
      message: {
        role: "assistant",
        content: response,
      },
      agent: {
        id: agent.id,
        name: agent.name,
      },
      ...(gate.status === "charged"
        ? { creditsRemaining: gate.balance }
        : {}),
    });
  } catch (error) {
    if (gate.status === "charged") await refundCredit(gate.keyHash);
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

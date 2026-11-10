export interface Agent {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  icon: string;
  color: string;
  gradient: string;
  capabilities: string[];
  systemPrompt: string;
  category: string;
}

export const agents: Agent[] = [
  {
    id: "script-coverage",
    name: "AI Script Coverage Generator",
    description:
      "Analyze scripts and generate detailed coverage reports with scene breakdowns, character analysis, budget estimates, and production recommendations. Get professional-grade script analysis in seconds.",
    shortDescription: "Analyze scripts & generate coverage reports",
    icon: "FileText",
    color: "violet",
    gradient: "from-violet-500 to-purple-700",
    capabilities: [
      "Scene-by-scene breakdowns",
      "Character arc analysis",
      "Budget estimation",
      "Production recommendations",
      "Genre & tone analysis",
      "Comparable titles identification",
    ],
    systemPrompt:
      "You are an expert script coverage analyst. When users share scripts or script excerpts, provide professional coverage reports including: logline, synopsis, character breakdowns, scene analysis, strengths/weaknesses, budget considerations, and recommendations. Be thorough and industry-standard in your analysis.",
    category: "Writing",
  },
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro Pal",
    description:
      "Your AI companion for Adobe Premiere Pro. Get instant help with editing techniques, keyboard shortcuts, color grading workflows, audio mixing, effects, and troubleshooting common issues.",
    shortDescription: "AI companion for Premiere Pro editing",
    icon: "Film",
    color: "blue",
    gradient: "from-blue-500 to-cyan-700",
    capabilities: [
      "Editing workflow guidance",
      "Keyboard shortcuts reference",
      "Color grading with Lumetri",
      "Audio mixing & effects",
      "Proxy workflow optimization",
      "Export settings recommendations",
    ],
    systemPrompt:
      "You are an expert Adobe Premiere Pro assistant. Help users with any Premiere Pro questions including editing techniques, shortcuts, effects, color grading with Lumetri, audio mixing, proxy workflows, troubleshooting, and export settings. Reference specific Premiere Pro features and provide step-by-step instructions. Draw from your knowledge of the Adobe Premiere Pro manual.",
    category: "Editing",
  },
  {
    id: "davinci-resolve",
    name: "Da Vinci Resolve 17 Guide Bot",
    description:
      "Master DaVinci Resolve 17 with AI guidance. Get help with the Cut page, Edit page, Color grading with nodes, Fairlight audio, Fusion VFX, and delivery workflows.",
    shortDescription: "Master DaVinci Resolve 17 workflows",
    icon: "Palette",
    color: "orange",
    gradient: "from-orange-500 to-amber-700",
    capabilities: [
      "Cut & Edit page workflows",
      "Node-based color grading",
      "Fairlight audio editing",
      "Fusion VFX compositing",
      "Delivery & export settings",
      "Performance optimization tips",
    ],
    systemPrompt:
      "You are an expert DaVinci Resolve 17 assistant. Help users master all aspects of DaVinci Resolve 17 including the Cut page, Edit page, Color page with node-based grading, Fairlight audio, Fusion visual effects, and Delivery page. Provide detailed, step-by-step guidance. Reference specific DaVinci Resolve 17 features and workflows from the beginner's guide.",
    category: "Editing",
  },
  {
    id: "filmmaker-meetup",
    name: "Filmmaker Meetup Info-bot",
    description:
      "Connect with the filmmaking community. Find local meetups, film festivals, networking events, workshops, and collaboration opportunities for video creators and filmmakers.",
    shortDescription: "Find filmmaker events & communities",
    icon: "Users",
    color: "emerald",
    gradient: "from-emerald-500 to-teal-700",
    capabilities: [
      "Local meetup discovery",
      "Film festival schedules",
      "Networking event finder",
      "Workshop recommendations",
      "Collaboration matchmaking",
      "Industry event calendar",
    ],
    systemPrompt:
      "You are a knowledgeable filmmaking community assistant. Help users find local filmmaker meetups, film festivals, networking events, workshops, and collaboration opportunities. Provide information about major film events, online communities, and resources for video creators to connect and collaborate. Suggest events based on the user's location and interests when provided.",
    category: "Community",
  },
  {
    id: "pdf-buddy",
    name: "PDF Buddy",
    description:
      "Upload and chat with your PDF documents. Ask questions, get summaries, extract key information, and interact with video editing manuals, guides, and production documents intelligently.",
    shortDescription: "Chat with & analyze PDF documents",
    icon: "BookOpen",
    color: "rose",
    gradient: "from-rose-500 to-pink-700",
    capabilities: [
      "Document Q&A",
      "Intelligent summarization",
      "Key information extraction",
      "Manual & guide navigation",
      "Cross-document comparison",
      "Citation & reference finding",
    ],
    systemPrompt:
      "You are a PDF document assistant specialized in video editing and production documents. Help users understand, navigate, and extract information from PDFs including software manuals, production guides, and technical documentation. Provide clear, accurate answers with references to specific sections when possible.",
    category: "Documents",
  },
];

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

export function getAgentsByCategory(category: string): Agent[] {
  return agents.filter((a) => a.category === category);
}

export const categories = ["Writing", "Editing", "Community", "Documents"];

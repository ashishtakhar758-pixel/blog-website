export type AiTool = {
  name: string;
  description: string;
  category: string;
  pricing: string;
  tags: string[];
};

export const tools: AiTool[] = [
  { name: "Cursor", description: "An AI-first code editor for navigating and changing complete codebases.", category: "Coding", pricing: "Paid plan", tags: ["IDE", "agents"] },
  { name: "GitHub Copilot", description: "Context-aware suggestions and chat assistance inside the developer workflow.", category: "Coding", pricing: "Subscription", tags: ["coding", "workflow"] },
  { name: "Notion AI", description: "Draft, summarize, and organize working documents where teams already collaborate.", category: "Writing", pricing: "Add-on", tags: ["documents", "teams"] },
  { name: "Perplexity", description: "A research companion that combines conversational answers with source discovery.", category: "Research", pricing: "Free / paid", tags: ["search", "sources"] },
  { name: "Midjourney", description: "A visual exploration tool for developing expressive image concepts from text.", category: "Image", pricing: "Subscription", tags: ["visuals", "concepts"] },
  { name: "Runway", description: "Generative video tools for creating, editing, and extending moving images.", category: "Video", pricing: "Free / paid", tags: ["video", "creative"] },
  { name: "Granola", description: "An AI meeting notepad that turns conversations into useful working context.", category: "Productivity", pricing: "Free / paid", tags: ["meetings", "notes"] },
  { name: "Claude", description: "A thoughtful assistant for analysis, drafting, and long-context collaboration.", category: "Writing", pricing: "Free / paid", tags: ["analysis", "long context"] },
];
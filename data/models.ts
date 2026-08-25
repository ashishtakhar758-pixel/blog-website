export type AiModel = {
  name: string;
  organization: string;
  type: string;
  strengths: string[];
  status: "Open" | "Closed";
};

export const models: AiModel[] = [
  { name: "GPT", organization: "OpenAI", type: "Multimodal language model", strengths: ["reasoning", "tool use", "broad knowledge"], status: "Closed" },
  { name: "Claude", organization: "Anthropic", type: "Language model", strengths: ["writing", "analysis", "long context"], status: "Closed" },
  { name: "Gemini", organization: "Google", type: "Multimodal model family", strengths: ["multimodal input", "search grounding", "speed"], status: "Closed" },
  { name: "Llama", organization: "Meta", type: "Open language model family", strengths: ["customization", "ecosystem", "local deployment"], status: "Open" },
  { name: "Mistral", organization: "Mistral AI", type: "Language model family", strengths: ["efficiency", "European languages", "deployment flexibility"], status: "Open" },
  { name: "Qwen", organization: "Alibaba Cloud", type: "Multilingual model family", strengths: ["coding", "multilingual work", "tool use"], status: "Open" },
  { name: "DeepSeek", organization: "DeepSeek", type: "Reasoning model family", strengths: ["mathematics", "coding", "efficient inference"], status: "Open" },
];
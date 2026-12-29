export const sections = ["foundations", "actions", "forms", "feedback", "navigation", "overlays", "data", "chat", "agent", "meetings"] as const;

export const site = "https://design.a5o.dev";

export type Section = (typeof sections)[number];

export const titles: Record<Section, string> = {
  foundations: "Foundations",
  actions: "Actions",
  forms: "Forms",
  feedback: "Feedback",
  navigation: "Navigation",
  overlays: "Overlays",
  data: "Data display",
  chat: "Chat",
  agent: "Agent and files",
  meetings: "Meetings",
};

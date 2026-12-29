export const sections = ["foundations", "actions", "forms", "feedback", "navigation", "overlays", "data", "chat", "agent", "meetings"] as const;

export const site = "https://design.a5o.dev";

export const screens = [
  { name: "chat", title: "Chat", width: 1280, height: 800 },
  { name: "settings", title: "Settings", width: 1280, height: 800 },
  { name: "dashboard", title: "Dashboard", width: 1280, height: 900 },
  { name: "sessions", title: "Sessions and trace drawer", width: 1280, height: 800 },
  { name: "team", title: "Team chat", width: 1280, height: 760 },
  { name: "meetings", title: "Meetings", width: 440, height: 640 },
  { name: "sign-in", title: "Sign in", width: 1280, height: 800 },
  { name: "mobile", title: "Mobile", width: 390, height: 844 },
] as const;

export type Screen = (typeof screens)[number]["name"];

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

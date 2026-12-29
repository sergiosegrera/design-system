export const site = "https://design.a5o.dev";
export const github = "https://github.com/sergiosegrera/design-system";

export const screens = [
  { name: "agent", title: "Coding agent", width: 1280, height: 800 },
  { name: "inbox", title: "Inbox", width: 1280, height: 800 },
  { name: "project", title: "Project board", width: 1280, height: 800 },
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

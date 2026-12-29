export const site = "https://design.a5o.dev";
export const github = "https://github.com/sergiosegrera/design-system";

export const illustrations = [
  {
    group: "Mascots",
    items: [
      { name: "knot", title: "Knot", use: "Mascot" },
      { name: "page", title: "Page", use: "Mascot" },
      { name: "cursor", title: "Cursor", use: "Editing and pointing" },
      { name: "papers", title: "Papers", use: "Documents" },
      { name: "folders", title: "Folders", use: "Empty lists" },
    ],
  },
  {
    group: "Files",
    items: [
      { name: "file-pdf", title: "PDF", use: "PDF files" },
      { name: "file-sheet", title: "Spreadsheet", use: "Sheets and CSV" },
      { name: "file-image", title: "Image", use: "Pictures" },
      { name: "file-audio", title: "Audio", use: "Recordings" },
      { name: "file-video", title: "Video", use: "Video files" },
      { name: "file-code", title: "Code", use: "Source files" },
      { name: "file-archive", title: "Archive", use: "Zipped files" },
      { name: "file-upload", title: "Upload", use: "Uploading" },
      { name: "file-deleted", title: "Deleted", use: "Trash" },
    ],
  },
  {
    group: "People",
    items: [
      { name: "hands", title: "Many people", use: "Home page" },
      { name: "face", title: "Face", use: "One person" },
      { name: "brain", title: "Thinking", use: "AI and agents" },
      { name: "crowd", title: "Crowd", use: "Teams" },
      { name: "crowd-ring", title: "Ring", use: "Meetings" },
      { name: "crowd-busts", title: "Busts", use: "Team page" },
      { name: "crowd-huddle", title: "Huddle", use: "Everyone" },
      { name: "crowd-hands", title: "Waving", use: "Welcome" },
      { name: "crowd-queue", title: "Profiles", use: "Handoff" },
    ],
  },
  {
    group: "Objects",
    items: [
      { name: "shapes", title: "Parts of a system", use: "Components" },
      { name: "foundations", title: "Stones", use: "Foundations" },
      { name: "screens", title: "Windows", use: "Screens" },
      { name: "envelopes", title: "Messages", use: "Empty inbox" },
      { name: "bubbles", title: "Speech bubbles", use: "Chat" },
      { name: "bars", title: "Bars", use: "Reporting" },
      { name: "chart", title: "Line chart", use: "Analytics" },
      { name: "network", title: "Network", use: "Connections" },
      { name: "keys", title: "Keys", use: "Permissions" },
    ],
  },
  {
    group: "Lines",
    items: [
      { name: "tangle", title: "Something went wrong", use: "Errors and missing pages" },
      { name: "untangle", title: "Untangle", use: "Resolved" },
      { name: "loop", title: "Loop", use: "Retry or sync" },
    ],
  },
] as const;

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

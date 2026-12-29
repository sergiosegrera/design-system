import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgentScreen } from "@/components/screens/agent";
import { InboxScreen } from "@/components/screens/inbox";
import { ProjectScreen } from "@/components/screens/project";
import { DashboardScreen } from "@/components/screens/dashboard";
import { MeetingsScreen } from "@/components/screens/meetings";
import { MobileScreen } from "@/components/screens/mobile";
import { SessionsScreen } from "@/components/screens/sessions";
import { SignInScreen } from "@/components/screens/sign-in";
import { TeamScreen } from "@/components/screens/team";
import { ChatScreen, SettingsScreen } from "@/components/screens/work";
import { screens, type Screen } from "@/lib/sections";

const views: Record<Screen, () => React.ReactNode> = {
  agent: AgentScreen,
  inbox: InboxScreen,
  project: ProjectScreen,
  chat: ChatScreen,
  settings: SettingsScreen,
  dashboard: DashboardScreen,
  sessions: SessionsScreen,
  team: TeamScreen,
  meetings: MeetingsScreen,
  "sign-in": SignInScreen,
  mobile: MobileScreen,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return screens.map(({ name }) => ({ screen: name }));
}

// Demo content, and the same screen as /screens, so it stays out of search.
export async function generateMetadata({ params }: { params: Promise<{ screen: string }> }): Promise<Metadata> {
  const { screen: name } = await params;
  return { title: screens.find((item) => item.name === name)?.title, robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  const { screen } = await params;
  const View = views[screen as Screen];
  if (!View) notFound();
  return <View />;
}

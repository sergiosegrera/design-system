import type { Metadata } from "next";
import { Overview } from "@/components/demos/overview";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <Overview />;
}

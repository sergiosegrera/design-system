"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Illustration } from "@/components/ui/feedback";

export function NotFound() {
  return (
    <div className="hero-height flex flex-col items-center justify-center gap-4 text-center">
      <Illustration src="/illustrations/tangle.png" />
      <h1 className="font-serif text-3xl leading-9">Page not found</h1>
      <p className="text-muted-foreground">The address may be wrong, or the page has moved.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Link href="/" className={buttonClass()}>Go to the overview</Link>
        <Link href="/components" className={buttonClass("secondary")}>Browse components</Link>
      </div>
    </div>
  );
}

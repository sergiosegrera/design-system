"use client";

import { useState } from "react";
import { Button, buttonClass } from "@/components/ui/button";
import { CodeInput, Field, Input } from "@/components/ui/form";
import { InkIcon } from "@/components/ui/ink-icon";

export function SignInScreen() {
  const [email, setEmail] = useState<string>();
  return (
    <div className="flex min-h-dvh p-2">
      {/* The quote panel stays dark in both themes. */}
      <aside data-theme="dark" className="relative hidden flex-1 flex-col items-center justify-center rounded-xl p-8 text-center md:flex" style={{ background: "#141414", colorScheme: "dark", color: "#fff" }}>
        <span aria-hidden className="absolute top-6 left-6 size-6 rounded-lg bg-on-brand" />
        <blockquote className="max-w-80 font-serif text-xl leading-7" style={{ color: "#8a8a8a" }}>
          “Follow-ups used to take my whole Friday. <span style={{ color: "#fff" }}>Now they are written before the call ends.</span> I check them and send.”
        </blockquote>
        <p className="mt-4" style={{ color: "#8a8a8a" }}>Sample quote</p>
      </aside>
      <main className="grid flex-1 place-items-center p-6">
        <form
          className="flex w-full max-w-72 flex-col items-center gap-4 text-center"
          onSubmit={(event) => {
            event.preventDefault();
            const typed = new FormData(event.currentTarget).get("email");
            if (typed) setEmail(String(typed));
          }}
        >
          {email && <InkIcon src="/icons/envelope.svg" size="lg" />}
          <div>
            <h1 className="font-serif text-3xl leading-9">{email ? "Check your email" : "Welcome to a5o"}</h1>
            <p className="text-xs text-muted-foreground">{email ? `Enter the code we sent to ${email}` : "Sign in or create an account"}</p>
          </div>
          {email ? (
            <CodeInput />
          ) : (
            <div className="w-full text-left">
              <Field label="Email address">
                <Input name="email" type="email" required placeholder="Enter your email address" />
              </Field>
            </div>
          )}
          <button type="submit" className={`${buttonClass()} w-full`}>{email ? "Verify" : "Continue"}</button>
          {email && (
            <Button type="button" variant="ghost" onClick={() => setEmail(undefined)}>
              Use another email
            </Button>
          )}
        </form>
      </main>
    </div>
  );
}

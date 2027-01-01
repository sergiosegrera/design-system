"use client";

import { Ellipsis, LayoutDashboard, MessageCircle, ReceiptText, Wallet } from "lucide-react";
import { useState } from "react";
import { InkBanknote, InkBasket, InkBus, InkMug } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/form";
import { BottomNav } from "@/components/ui/nav";
import { BottomSheet } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";

const days = [
  ["Today", [["Cafe Olimpico", "Coffee", InkMug, "−$4.50"], ["Metro", "Groceries", InkBasket, "−$62.18"]]],
  ["Yesterday", [["Payroll", "Income", InkBanknote, "+$2,400.00"], ["STM", "Transport", InkBus, "−$3.75"], ["Dispatch", "Coffee", InkMug, "−$5.25"], ["Jean-Talon Market", "Groceries", InkBasket, "−$38.00"]]],
] as const;

const tabs = [
  { label: "Chat", icon: MessageCircle },
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transactions", icon: ReceiptText },
  { label: "Accounts", icon: Wallet },
  { label: "More", icon: Ellipsis },
];

export function MobileScreen() {
  const [filter, setFilter] = useState("All");
  return (
    <div className="mx-auto flex h-dvh max-w-105 flex-col">
      <ScrollArea label="Transactions" className="flex-1" contentClassName="px-4 pt-10 pb-24">
      <h1 className="font-serif text-3xl leading-9">Transactions</h1>
      <div className="mt-4">
        <SegmentedControl label="Show" items={["All", "Spending", "Income"]} value={filter} onValueChange={(next: string | null) => setFilter(next ?? "All")} />
      </div>
      {days.map(([day, items]) => (
        <section key={day} className="mt-4">
          <h2 className="pb-2 text-xs text-muted-foreground">{day}</h2>
          {items
            .filter(([, , , amount]) => filter === "All" || (filter === "Income") === amount.startsWith("+"))
            .map(([merchant, category, Icon, amount]) => (
              <div key={merchant} className="flex h-12 items-center gap-3">
                <Icon size="sm" />
                <span className="flex-1">
                  <span className="block font-medium">{merchant}</span>
                  <span className="block text-xs text-muted-foreground">{category}</span>
                </span>
                <span className="numeric font-medium">{amount}</span>
              </div>
            ))}
        </section>
      ))}
      <div className="mt-4">
        <BottomSheet trigger="Show a transaction" title="Cafe Olimpico">
          <p className="numeric text-center text-3xl leading-9 font-semibold">−$4.50</p>
          <p className="text-center text-muted-foreground">Cafe Olimpico</p>
          <dl className="mt-6 grid grid-cols-2 gap-y-3">
            {[["Date", "Dec 27"], ["Account", "Chequing"], ["Category", "Coffee"]].map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="numeric text-right">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex justify-end">
            <Button>Change category</Button>
          </div>
        </BottomSheet>
      </div>
      </ScrollArea>
      <div className="fixed inset-x-0 bottom-4 flex justify-center">
        <BottomNav items={tabs} />
      </div>
    </div>
  );
}

"use client";

import { Bus, HeartPulse, Plus, ReceiptText, ShoppingBag, ShoppingBasket, Utensils } from "lucide-react";
import { InkBasket, InkBus, InkFirstAid, InkReceipt, InkShoppingBag, InkUtensils } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/data";
import { ProgressBar } from "@/components/ui/feedback";
import { SidebarItem } from "@/components/ui/nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarDrawer } from "@/components/ui/sidebar-layout";

const categories = {
  Groceries: { icon: ShoppingBasket, drawing: InkBasket, color: "accent-green", total: 684 },
  Dining: { icon: Utensils, drawing: InkUtensils, color: "accent-orange", total: 470 },
  Shopping: { icon: ShoppingBag, drawing: InkShoppingBag, color: "accent-purple", total: 385 },
  Transport: { icon: Bus, drawing: InkBus, color: "accent-cyan", total: 300 },
  Bills: { icon: ReceiptText, drawing: InkReceipt, color: "accent-yellow", total: 214 },
  Health: { icon: HeartPulse, drawing: InkFirstAid, color: "accent-red", total: 85 },
};

const recent: [string, keyof typeof categories, string, string][] = [
  ["Metro", "Groceries", "Dec 27", "−$62.18"],
  ["Cafe Olimpico", "Dining", "Dec 27", "−$4.50"],
  ["STM", "Transport", "Dec 26", "−$3.75"],
  ["Simons", "Shopping", "Dec 23", "−$89.00"],
  ["Hydro-Québec", "Bills", "Dec 20", "−$74.20"],
];

function Donut() {
  const all = Object.values(categories);
  const sum = all.reduce((total, item) => total + item.total, 0);
  let before = 0;
  return (
    <div className="relative size-60 shrink-0">
      <svg viewBox="0 0 100 100" role="img" aria-label="Spending by category" className="size-full -rotate-90">
        {all.map((item) => {
          const share = (item.total / sum) * 100;
          const offset = -before;
          before += share;
          return <circle key={item.color} cx="50" cy="50" r="43" fill="none" stroke={`var(--${item.color})`} strokeWidth="14" pathLength="100" strokeDasharray={`${share - 0.5} ${100 - share + 0.5}`} strokeDashoffset={offset} />;
        })}
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <p className="numeric text-3xl leading-9 font-semibold">$2,138</p>
        <p className="text-xs text-muted-foreground">December</p>
      </div>
    </div>
  );
}

export function DashboardScreen() {
  const nav = (
    <>
    <p className="px-2 py-2 font-semibold">Spendo</p>
    {["Chat", "Dashboard", "Transactions", "Accounts", "Categories"].map((name) => (
      <SidebarItem key={name} label={name} active={name === "Dashboard"} />
    ))}
    </>
  );
  return (
    <div className="flex h-dvh">
      <aside className="max-md:hidden flex w-56 shrink-0 flex-col gap-0.5 p-2">
        {nav}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <ScrollArea label="Dashboard" className="flex-1" contentClassName="p-4 md:p-8">
        <div className="flex items-center gap-2">
          <SidebarDrawer title="Navigation" className="md:hidden">
            <div className="flex flex-col gap-0.5 p-2">{nav}</div>
          </SidebarDrawer>
          <h1 className="flex-1 font-serif text-3xl leading-9">Dashboard</h1>
          <Button variant="brand" icon={<Plus aria-hidden className="size-4" />}>
            Connect account
          </Button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <StatCard className="w-full" label="Spent" value="$2,138" change="+8% vs November" />
          <StatCard className="w-full" label="Income" value="$4,800" change="+2% vs November" good />
          <StatCard className="w-full" label="Saved" value="$2,662" change="−2% vs November" />
        </div>
        <div className="mt-4 flex flex-col items-center justify-center gap-6 rounded-xl bg-muted p-6 lg:flex-row lg:gap-16">
          <Donut />
          <ul className="flex w-full max-w-72 flex-col gap-3">
            {Object.entries(categories).map(([name, { drawing: Drawing, color, total }]) => (
              <li key={name} className="flex items-center gap-3">
                <Drawing size="sm" />
                <span className="flex-1">
                  <span className="flex justify-between text-xs">
                    <span className="font-medium">{name}</span>
                    <span className="numeric text-muted-foreground">${total}</span>
                  </span>
                  <ProgressBar value={(total / 684) * 100} label={name} color={color} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <table className="mt-4 w-full text-left">
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th colSpan={4} className="h-8 rounded-lg bg-muted px-3 font-normal">Recent transactions</th>
            </tr>
          </thead>
          <tbody>
            {recent.map(([merchant, category, date, amount]) => {
              const { icon: Icon, color } = categories[category];
              return (
                <tr key={merchant} className="[&>td]:h-9 [&>td]:px-3">
                  <td>{merchant}</td>
                  <td className="sm:w-36">
                    <span className="inline-flex h-6 items-center gap-1 rounded-lg bg-muted px-2 text-xs font-medium" style={{ color: `var(--${color})` }}>
                      <Icon aria-hidden className="size-3" />
                      {category}
                    </span>
                  </td>
                  <td className="numeric w-24 text-muted-foreground max-sm:hidden">{date}</td>
                  <td className="numeric text-right sm:w-28">{amount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </ScrollArea>
      </main>
    </div>
  );
}

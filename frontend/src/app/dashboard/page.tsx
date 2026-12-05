
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { api } from "@/lib/api";

type Wallet = {
  id: number;
  name: string;
  balance: string;
  currency?: string;
};

type Txn = {
  id: number;
  amount: string;
  status: string;
  created_at: string;
};

const QUICK_LINKS = [
  { href: "/wallets", label: "My wallets", icon: "◫", description: "View your accounts" },
  { href: "/transfers", label: "New transfer", icon: "↗", description: "Move simulated funds" },
  { href: "/beneficiaries", label: "Beneficiaries", icon: "♙", description: "Manage saved accounts" },
  { href: "/statements", label: "Statements", icon: "▤", description: "Review account activity" },
  { href: "/disputes", label: "Disputes", icon: "◇", description: "Track your requests" },
  { href: "/transactions", label: "Transactions", icon: "↕", description: "View transaction history" },
];

function money(value: number, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(2)}`;
  }
}

export default function DashboardPage() {
  const { user, token, ready } = useAuth();
  const router = useRouter();

  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [txns, setTxns] = useState<Txn[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  useEffect(() => {
    if (!token) return;

    let active = true;

    Promise.all([
      api<{ wallets: Wallet[] }>("/api/wallets", { token }),
      api<{ transactions: Txn[] }>("/api/transactions", { token }),
    ])
      .then(([walletData, transactionData]) => {
        if (!active) return;
        setWallets(walletData.wallets);
        setTxns(transactionData.transactions);
        setLoadError("");
      })
      .catch(() => {
        if (active) setLoadError("Unable to load account data. Please refresh.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  if (!ready || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8FC] text-[#64748B]">
        Loading FinCore...
      </div>
    );
  }

  const currency = wallets[0]?.currency || "USD";
  const total = wallets
    .filter((wallet) => (wallet.currency || "USD") === currency)
    .reduce((sum, wallet) => sum + Number(wallet.balance), 0);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-[#F7F8FC] px-4 py-6 sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-[#64748B]">{today}</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#172B4D] sm:text-3xl">
              Welcome back, {user.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">{user.email}</p>
          </div>

          <Link
            href="/transfers"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2457D6] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/10 transition hover:bg-[#1946B8]"
          >
            <span>＋</span> New transfer
          </Link>
        </header>

        {loadError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {loadError}
          </div>
        )}

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="relative overflow-hidden rounded-2xl bg-[#2457D6] p-6 text-white shadow-lg shadow-blue-900/10 sm:col-span-2">
            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[28px] border-white/10" />
            <div className="absolute -bottom-20 right-20 h-40 w-40 rounded-full bg-white/5" />

            <div className="relative">
              <p className="text-sm font-medium text-blue-100">Total wallet balance</p>
              <p className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {loading ? "Loading..." : money(total, currency)}
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-blue-100">
                <span className="rounded-full bg-white/15 px-3 py-1">● Simulated funds</span>
                <span>{wallets.length} wallet(s)</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7EAF2] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#64748B]">Total wallets</p>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-[#2457D6]">◫</span>
            </div>
            <p className="mt-5 text-3xl font-bold text-[#172B4D]">
              {loading ? "—" : wallets.length}
            </p>
            <p className="mt-2 text-xs text-[#94A3B8]">Your active asset accounts</p>
          </div>

          <div className="rounded-2xl border border-[#E7EAF2] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-[#64748B]">Transactions</p>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">↕</span>
            </div>
            <p className="mt-5 text-3xl font-bold text-[#172B4D]">
              {loading ? "—" : txns.length}
            </p>
            <p className="mt-2 text-xs text-[#94A3B8]">Recorded transfers</p>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-3">

          <div className="overflow-hidden rounded-2xl border border-[#E7EAF2] bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between border-b border-[#EEF0F5] px-6 py-5">
              <div>
                <h2 className="font-bold text-[#172B4D]">Recent transactions</h2>
                <p className="mt-1 text-xs text-[#94A3B8]">Your latest financial activity</p>
              </div>
              <Link
                href="/transactions"
                className="text-sm font-semibold text-[#2457D6] hover:underline"
              >
                View all →
              </Link>
            </div>

            {loading ? (
              <div className="p-8 text-center text-sm text-[#94A3B8]">
                Loading transactions...
              </div>
            ) : txns.length === 0 ? (
              <div className="p-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#2457D6]">↕</div>
                <p className="mt-4 font-semibold text-[#172B4D]">No transactions yet</p>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Your transaction activity will appear here.
                </p>
                <Link
                  href="/transfers"
                  className="mt-5 inline-block rounded-lg bg-[#2457D6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1946B8]"
                >
                  Make a transfer
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[#EEF0F5]">
                {txns.slice(0, 6).map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#FAFBFF]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg text-[#2457D6]">
                        ↗
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#172B4D]">
                          Transfer #{transaction.id}
                        </p>
                        <p className="mt-1 text-xs text-[#94A3B8]">
                          {new Date(transaction.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-bold text-[#172B4D]">
                        {money(Number(transaction.amount), currency)}
                      </p>
                      <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium capitalize text-emerald-700">
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E7EAF2] bg-white shadow-sm">
            <div className="border-b border-[#EEF0F5] px-6 py-5">
              <h2 className="font-bold text-[#172B4D]">Quick actions</h2>
              <p className="mt-1 text-xs text-[#94A3B8]">Manage your finances</p>
            </div>

            <div className="space-y-1 p-3">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-[#F2F5FF]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FF] text-xl text-[#2457D6] transition group-hover:bg-[#2457D6] group-hover:text-white">
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#172B4D]">{item.label}</span>
                    <span className="mt-0.5 block text-xs text-[#94A3B8]">{item.description}</span>
                  </span>
                  <span className="text-lg text-[#94A3B8]">›</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <footer className="rounded-xl border border-blue-100 bg-blue-50/70 px-5 py-4">
          <p className="text-xs leading-5 text-[#526783]">
            <strong>FinCore Simulation:</strong> This platform is for educational
            purposes only. All balances and transactions are simulated. No real
            funds are held or transferred.
          </p>
        </footer>

      </div>
    </main>
  );
}

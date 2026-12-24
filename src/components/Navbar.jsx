"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LogOut, ShoppingCart, User } from "lucide-react";
import PriceTicker from "./PriceTicker";

const API = "https://openapi.programming-hero.com/api/bazardor/categories";
const DEMO_USER = { name: "Ashikur Rahaman", email: "demo@example.com" };

const subscribe = () => () => {};
const getToday = () =>
  new Date().toLocaleDateString("bn-BD", { dateStyle: "full", timeZone: "Asia/Dhaka" });

export default function Navbar() {
  const pathname = usePathname();
  const today = useSyncExternalStore(subscribe, getToday, () => "");
  const [user, setUser] = useState(DEMO_USER);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(API)
      .then((res) => (res.ok ? res.json() : []))
      .then(setCategories)
      .catch(console.error);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-[#fafcfa] text-gray-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-xl bg-green-700 text-white">
            <ShoppingCart size={20} />
          </span>
          <span>
            <span className="block text-xl font-bold leading-tight">বাজার দর</span>
            <span className="block min-h-4 text-xs text-gray-500">{today}</span>
          </span>
        </Link>

        {user ? (
          <>
            <button popoverTarget="user-menu" className="flex cursor-pointer items-center gap-2">
              <span className="grid h-6 w-9 place-items-center rounded-full bg-green-700 text-sm font-bold text-white">
                {user.name[0]}
              </span>
              <span className="hidden text-sm font-semibold sm:block">{user.name}</span>
              <ChevronDown size={14} />
            </button>

            <div
              id="user-menu"
              popover="auto"
              className="fixed inset-auto top-16 right-[max(1rem,calc(50vw-35rem))] m-0 w-64 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg"
            >
              <div className="px-3 py-2">
                <p className="text-sm font-semibold text-gray-600">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <Link
                href="/profile"
                onClick={(e) => e.currentTarget.parentElement.hidePopover()}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-gray-100"
              >
                <User size={16} /> আমার প্রোফাইল
              </Link>
              <button
                onClick={() => setUser(null)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={16} /> সাইন আউট
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Link href="/login" className="rounded-full px-4 py-2 hover:bg-gray-100">
              সাইন ইন
            </Link>
            <Link href="/register" className="rounded-full bg-green-700 px-4 py-2 text-white">
              সাইন আপ
            </Link>
          </div>
        )}
      </div>

      <nav className="border-t border-gray-200">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2">
          {categories.map((cat) => {
            const href = `/category/${cat.slug}`;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm ${
                  pathname === href ? "bg-green-700 text-white" : "hover:bg-green-50"
                }`}
              >
                {cat.icon} {cat.nameBn}
              </Link>
            );
          })}
        </div>
      </nav>

      <PriceTicker />
    </header>
  );
}
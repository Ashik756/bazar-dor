import { Suspense } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { UNITS } from "@/components/ProductCard";

const API = "https://openapi.programming-hero.com/api/bazardor/products";
const BOX = "rounded-2xl border border-gray-200 bg-[#fafcfa] p-4 sm:p-6";

const bn = (n) =>
  n.toLocaleString("bn-BD", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
const average = (m) => (m.min + m.max) / 2;

async function Details({ params }) {
  const { slug } = await params;

  // protected route: লগইন না থাকলে সাইন ইন পেজে
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?protected=1");

  const res = await fetch(`${API}?slug=${slug}`, { cache: "no-store" });
  if (!res.ok) throw new Error("তথ্য আনা যায়নি");
  const product = (await res.json()).find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p className="text-5xl font-bold">৪০৪</p>
        <p className="mt-2 text-gray-500">পণ্যটি পাওয়া যায়নি</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white">
          হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  const { nameBn, image, category, categoryNameBn, today, yesterday, change, markets } = product;
  const unit = UNITS[product.unit] ?? product.unit;
  const diff = today - yesterday;
  const color = change.dir === "up" ? "text-red-600" : change.dir === "down" ? "text-green-700" : "text-gray-600";
  const arrow = change.dir === "up" ? "▲" : change.dir === "down" ? "▼" : "—";

  const rows = markets.toSorted((a, b) => average(a) - average(b));
  const summary = [
    { label: "সর্বনিম্ন দাম", value: Math.min(...markets.map((m) => m.min)), note: "সবচেয়ে কম দামের বাজার", color: "text-green-700" },
    { label: "সর্বাধিক দাম", value: Math.max(...markets.map((m) => m.max)), note: "সবচেয়ে বেশি দামের বাজার", color: "text-red-600" },
    { label: "গড় দাম", value: Math.round(rows.reduce((sum, m) => sum + average(m), 0) / rows.length), note: `প্রতি ${unit}-এর হিসাবে`, color: "text-green-700" },
  ];

  return (
    <>
      <nav className="flex gap-2 text-sm text-gray-600">
        <Link href="/">হোম</Link> ›
        <Link href={`/category/${category}`}>{categoryNameBn}</Link> ›
        <span>{nameBn}</span>
      </nav>

      <section className={`${BOX} flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left`}>
        <span className="grid size-24 shrink-0 place-items-center rounded-2xl bg-[#f0f5f1] text-5xl">{image}</span>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{nameBn}</h1>
          <p className="text-sm text-gray-500">প্রতি {unit} · {categoryNameBn}</p>
          <p className="mt-2">
            {diff === 0 ? (
              "গতকালের তুলনায় আজ দাম অপরিবর্তিত"
            ) : (
              <>
                গতকালের তুলনায় আজ দাম <b>{diff > 0 ? "বেড়েছে" : "কমেছে"}</b> · {bn(Math.abs(diff))} টাকা
              </>
            )}
          </p>
        </div>
        <div className="rounded-2xl bg-[#f0f5f1] px-8 py-4 text-center text-gray-600">
          <p className="text-sm">আজকের দাম</p>
          <p className="text-3xl font-bold text-gray-900">{bn(today)}</p>
          <p className="text-sm">টাকা / {unit}</p>
          <p className={`text-sm font-semibold ${color}`}>{arrow} {bn(Math.abs(change.pct))}%</p>
        </div>
      </section>

      <section className={BOX}>
        <h2 className="text-lg font-bold">দামের সারসংক্ষেপ</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {summary.map((s) => (
            <div key={s.label} className="rounded-2xl border border-gray-200 p-4">
              <p className="text-sm">{s.label}</p>
              <p className={s.color}>
                <span className="text-2xl font-bold">{bn(s.value)}</span> টাকা
              </p>
              <p className="text-xs text-gray-500">{s.note}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-8 text-lg font-bold">বাজারভিত্তিক আজকের দাম</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full whitespace-nowrap text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3">
            <thead className="text-gray-500">
              <tr className="text-left">
                <th>বাজার</th>
                <th>বিভাগ</th>
                <th className="text-right">সর্বনিম্ন</th>
                <th className="text-right">সর্বাধিক</th>
                <th className="text-right">গড়</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.market} className="border-t border-gray-200 even:bg-[#f0f5f1]">
                  <td className="font-semibold">{m.market}</td>
                  <td>{m.division}</td>
                  <td className="text-right">{bn(m.min)} টাকা</td>
                  <td className="text-right">{bn(m.max)} টাকা</td>
                  <td className="text-right font-bold">{bn(average(m))} টাকা</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function ProductPage({ params }) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 text-gray-900">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-gray-200" />}>
        <Details params={params} />
      </Suspense>
    </main>
  );
}
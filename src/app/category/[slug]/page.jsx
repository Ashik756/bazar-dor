import { Suspense } from "react";
import Link from "next/link";
import CategoryProducts from "@/components/CategoryProducts";

const API = "https://openapi.programming-hero.com/api/bazardor";

async function getData(path) {
  const res = await fetch(API + path, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("তথ্য আনা যায়নি");
  return res.json();
}

async function Category({ params }) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    getData(`/categories/${slug}`),
    getData(`/products?category=${slug}`),
  ]);

  if (!category || !products?.length) {
    return (
      <div className="py-20 text-center">
        <p className="text-5xl font-bold">৪০৪</p>
        <p className="mt-2 text-gray-500">এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white">
          হোম পেজে ফিরে যান
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-[#fafcfa] p-5">
        <span className="text-4xl">{category.icon}</span>
        <div>
          <h1 className="text-2xl font-bold">{category.nameBn}</h1>
          <p className="text-sm text-gray-500">
            {products.length.toLocaleString("bn-BD")}টি পণ্যের আজকের দাম ও পরিবর্তন
          </p>
        </div>
      </div>

      <CategoryProducts key={slug} products={products} />
    </>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <p className="col-span-full text-gray-500">লোড হচ্ছে…</p>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-36 animate-pulse rounded-2xl bg-gray-200" />
      ))}
    </div>
  );
}

export default function CategoryPage({ params }) {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 text-gray-900">
      <Suspense fallback={<Skeleton />}>
        <Category params={params} />
      </Suspense>
    </main>
  );
}
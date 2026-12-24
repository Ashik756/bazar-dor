import { Suspense } from "react";
import ProductCard from "./ProductCard";

const API = "https://openapi.programming-hero.com/api/bazardor/products";
const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

const top6 = (products, dir) =>
  products
    .filter((p) => p.change.dir === dir)
    .sort((a, b) => Math.abs(b.change.pct) - Math.abs(a.change.pct))
    .slice(0, 6);

function Grid({ products }) {
  return (
    <div className={`mt-4 ${GRID}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

async function Products() {
  const res = await fetch(API, { cache: "no-store" });
  if (!res.ok) throw new Error("পণ্যের তথ্য আনা যায়নি");
  const products = await res.json();

  return (
    <>
      <section>
        <h2 className="text-xl font-bold">
          <span className="text-red-600">▲</span> আজ দাম বেড়েছে
        </h2>
        <Grid products={top6(products, "up")} />
      </section>

      <section>
        <h2 className="text-xl font-bold">
          <span className="text-green-700">▼</span> আজ দাম কমেছে
        </h2>
        <Grid products={top6(products, "down")} />
      </section>

      <section id="সব-পণ্য" className="scroll-mt-44">
        <h2 className="text-xl font-bold">সব পণ্য</h2>
        <p className="mt-1 text-sm text-gray-500">
          মোট {products.length.toLocaleString("bn-BD")}টি পণ্য দেখানো হচ্ছে
        </p>
        <Grid products={products} />
      </section>
    </>
  );
}

function Skeleton() {
  return (
    <div id="সব-পণ্য" className={GRID}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-36 animate-pulse rounded-2xl bg-gray-200" />
      ))}
    </div>
  );
}

export default function ProductSections() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-6 text-gray-900">
      <Suspense fallback={<Skeleton />}>
        <Products />
      </Suspense>
    </div>
  );
}
"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function CategoryProducts({ products }) {
  const [sort, setSort] = useState("default");

  const list =
    sort === "default"
      ? products
      : products.toSorted((a, b) => (sort === "low" ? a.today - b.today : b.today - a.today));

  return (
    <>
      <div className="flex items-center justify-end gap-2 rounded-2xl border border-gray-200 bg-[#fafcfa] p-3 sm:px-8">
        <label htmlFor="sort" className="text-sm text-gray-500">সাজান</label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="default">ডিফল্ট</option>
          <option value="low">দাম: কম থেকে বেশি</option>
          <option value="high">দাম: বেশি থেকে কম</option>
        </select>
      </div>

      <p className="text-sm text-gray-500">
        মোট {products.length.toLocaleString("bn-BD")}টি পণ্য দেখানো হচ্ছে
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
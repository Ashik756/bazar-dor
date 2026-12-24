import Link from "next/link";

export const UNITS = { kg: "কেজি", litre: "লিটার", liter: "লিটার", dozen: "ডজন", piece: "পিস" };

const BADGES = {
  up: { icon: "▲", color: "text-red-600" },
  down: { icon: "▼", color: "text-green-700" },
  flat: { icon: "—", color: "text-gray-600" },
};

export default function ProductCard({ product }) {
  const { slug, nameBn, image, unit, today, change } = product;
  const badge = BADGES[change.dir] ?? BADGES.flat;

  return (
    <Link
      href={`/product/${slug}`}
      className="block rounded-2xl border border-gray-200 bg-[#fafcfa] p-4 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f0f5f1] text-2xl">
          {image}
        </span>
        <div>
          <h3 className="font-bold text-gray-900">{nameBn}</h3>
          <p className="text-xs text-gray-500">প্রতি {UNITS[unit] ?? unit}</p>
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500">আজকের দাম</p>
      <div className="flex items-center justify-between">
        <p className="text-gray-900">
          <span className="text-xl font-bold">{today.toLocaleString("bn-BD")}</span> টাকা
        </p>
        <span className={`rounded-full bg-[#f0f5f1] px-2 py-1 text-xs ${badge.color}`}>
          {badge.icon}{" "}
          {Math.abs(change.pct).toLocaleString("bn-BD", { minimumFractionDigits: 1 })}%
        </span>
      </div>
    </Link>
  );
}
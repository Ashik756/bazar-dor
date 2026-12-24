import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-20 text-center text-gray-900">
      <p className="text-6xl font-bold text-green-700">৪০৪</p>
      <h1 className="mt-3 text-xl font-bold">পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="mt-1 text-gray-500">ঠিকানাটা ভুল হতে পারে, অথবা পেজটি সরানো হয়েছে।</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white hover:bg-green-800"
      >
        হোম পেজে ফিরে যান
      </Link>
    </main>
  );
}
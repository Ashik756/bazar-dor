import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

async function Profile() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?protected=1");
  const { name, email, image } = session.user;

  return (
    <div className="space-y-3 rounded-2xl border border-gray-200 bg-[#fafcfa] p-6 text-center">
      {image ? (
        <Image unoptimized width={80} height={80} src={image} alt="প্রোফাইল ছবি" referrerPolicy="no-referrer" className="mx-auto size-20 rounded-full object-cover" />
      ) : (
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-green-700 text-3xl font-bold uppercase text-white">
          {name?.[0] ?? email[0]}
        </span>
      )}
      <h1 className="text-2xl font-bold">{name}</h1>
      <p className="break-all text-gray-500">{email}</p>
      <Link href="/profile/update" className="inline-block rounded-lg bg-green-700 px-4 py-2 font-semibold text-white">
        আপডেট করুন
      </Link>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-10 text-gray-900">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-gray-200" />}>
        <Profile />
      </Suspense>
    </main>
  );
}
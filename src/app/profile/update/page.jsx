import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UpdateNameForm from "@/components/UpdateNameForm";

async function Update() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?protected=1");

  return <UpdateNameForm currentName={session.user.name} />;
}

export default function UpdatePage() {
  return (
    <main className="mx-auto w-full max-w-md px-4 py-10 text-gray-900">
      <Suspense fallback={<div className="h-56 animate-pulse rounded-2xl bg-gray-200" />}>
        <Update />
      </Suspense>
    </main>
  );
}
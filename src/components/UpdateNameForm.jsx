"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function UpdateNameForm({ currentName }) {
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("name").trim();
    if (!name) return toast.error("নাম লিখুন");

    const { error } = await authClient.updateUser({ name });
    if (error) return toast.error(error.message || "আপডেট করা যায়নি");

    toast.success("নাম আপডেট হয়েছে");
    router.push("/profile");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-gray-200 bg-[#fafcfa] p-6">
      <h1 className="text-center text-2xl font-bold">তথ্য আপডেট করুন</h1>
      <label htmlFor="name" className="block text-sm">নাম</label>
      <input id="name" name="name" defaultValue={currentName} required className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2" />
      <button className="w-full cursor-pointer rounded-lg bg-green-700 py-2 font-semibold text-white">
        Update Information
      </button>
    </form>
  );
}
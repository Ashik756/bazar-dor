"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const INPUT = "w-full rounded-lg border border-gray-300 bg-white px-3 py-2";
const BUTTON = "w-full cursor-pointer rounded-lg border border-gray-300 py-2 font-semibold";

export default function AuthForm({ isSignUp }) {
  const router = useRouter();

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("protected")) {
      toast.error("পণ্যের বিস্তারিত দেখতে সাইন ইন করুন", { id: "protected" });
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const id = toast.loading("অপেক্ষা করুন…");

    const { error } = isSignUp
      ? await authClient.signUp.email(data)
      : await authClient.signIn.email(data);

    if (error) return toast.error(error.message || "কিছু একটা সমস্যা হয়েছে", { id });

    toast.success(isSignUp ? "রেজিস্ট্রেশন সফল, এবার সাইন ইন করুন" : "সাইন ইন সফল", { id });
    router.push(isSignUp ? "/signin" : "/");
  }

  async function social(provider) {
    const { error } = await authClient.signIn.social({ provider, callbackURL: "/" });
    if (error) toast.error(error.message || "সাইন ইন করা যায়নি");
  }

  return (
    <main className="mx-auto w-full max-w-md px-4 py-10 text-gray-900">
      <div className="space-y-4 rounded-2xl border border-gray-200 bg-[#fafcfa] p-6">
        <h1 className="text-center text-2xl font-bold">{isSignUp ? "সাইন আপ" : "সাইন ইন"}</h1>

        <form
          onSubmit={handleSubmit}
          onInvalid={() => toast.error("সব ঘর ঠিকভাবে পূরণ করুন", { id: "invalid" })}
          className="space-y-3"
        >
          {isSignUp && <input name="name" placeholder="নাম" required className={INPUT} />}
          <input name="email" type="email" placeholder="ইমেইল" required className={INPUT} />
          <input name="password" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" required minLength={8} className={INPUT} />
          <button className="w-full cursor-pointer rounded-lg bg-green-700 py-2 font-semibold text-white">
            {isSignUp ? "রেজিস্টার করুন" : "লগইন করুন"}
          </button>
        </form>

        <button onClick={() => social("google")} className={BUTTON}>Google দিয়ে চালিয়ে যান</button>
        <button onClick={() => social("github")} className={BUTTON}>GitHub দিয়ে চালিয়ে যান</button>

        <p className="text-center text-sm">
          {isSignUp ? "আগেই অ্যাকাউন্ট আছে? " : "অ্যাকাউন্ট নেই? "}
          <Link href={isSignUp ? "/signin" : "/signup"} className="font-semibold text-green-700">
            {isSignUp ? "সাইন ইন" : "সাইন আপ"}
          </Link>
        </p>
      </div>
    </main>
  );
}
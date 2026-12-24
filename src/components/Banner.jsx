"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import heroImage from "@/assets/bazar-hero.png";

const subscribe = () => () => {};
const getToday = () =>
  new Date().toLocaleDateString("bn-BD", { dateStyle: "full", timeZone: "Asia/Dhaka" });

export default function Banner() {
  const today = useSyncExternalStore(subscribe, getToday, () => "");

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:py-6">
      <div className="flex flex-col-reverse items-center gap-6 rounded-3xl border border-gray-200 bg-[#fafcfa] p-5 sm:p-8 md:flex-row md:justify-between lg:min-h-97">
        <div className="text-center md:max-w-xl md:text-left">
          <p className="inline-block min-h-7 rounded-full bg-green-100/70 px-3 py-1 text-sm text-green-800">
            {today}
          </p>

          <h1 className="mt-3 text-3xl font-bold leading-tight text-gray-900 lg:text-[2.75rem]">
            আজকের বাজারের দাম এক নজরে
          </h1>

          <p className="mt-3 text-base text-gray-600 lg:text-lg">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়,
            সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
          </p>

          <a
            href="#সব-পণ্য"
            className="mt-5 inline-block rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white shadow hover:bg-green-800"
          >
            সব পণ্য দেখুন
          </a>
        </div>

        <Image
          src={heroImage}
          alt="ফল ভর্তি ঝুড়ি"
          preload
          className="h-auto w-48 sm:w-64 md:w-2/5 lg:w-80"
        />
      </div>
    </section>
  );
}
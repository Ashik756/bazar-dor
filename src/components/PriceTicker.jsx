"use client";

import { useEffect, useState } from "react";

const API = "https://openapi.programming-hero.com/api/bazardor/products";
const UNITS = {
    kg: "কেজি",
    litre: "লিটার",
    liter: "লিটার",
    dozen: "ডজন",
    hali: "হালি",
    piece: "পিস"
};

const bn = (n, digits = 0) => n.toLocaleString("bn-BD", { minimumFractionDigits: digits });

export default function PriceTicker() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch(API)
            .then((res) => (res.ok ? res.json() : []))
            .then(setProducts)
            .catch(console.error);
    }, []);

    if (!products.length) return null;

    return (
        <div className="overflow-hidden border-y border-gray-200 bg-white">
            <style>{`@keyframes ticker { to { transform: translateX(-50%); } }`}</style>

            {/* তালিকা দুবার রাখা হয়েছে, তাই স্ক্রল কখনো ফাঁকা হয় না */}
            <div
                className="flex w-max hover:[animation-play-state:paused]"
                style={{ animation: `ticker ${products.length * 4}s linear infinite` }}
            >
                {[...products, ...products].map((p, i) => (
                    <span key={i} className="flex shrink-0 gap-1.5 border-r border-gray-200 px-4 py-2 text-sm">
                        <span>{p.image}</span>
                        <span className="font-medium">{p.nameBn}</span>
                        <span className="text-gray-600">
                            {bn(p.today)} টাকা/{UNITS[p.unit] ?? p.unit}
                        </span>
                        {p.change.dir === "up" ? (
                            <span className="text-red-600">▲ {bn(p.change.pct, 1)}%</span>
                        ) : p.change.dir === "down" ? (
                            <span className="text-green-600">▼ {bn(p.change.pct, 1)}%</span>
                        ) : (
                            <span className="text-gray-400">— {bn(0, 1)}%</span>
                        )}
                    </span>
                ))}
            </div>
        </div>
    );
}
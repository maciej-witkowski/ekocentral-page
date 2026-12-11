"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Link from "next/link";

const storageKey = "ekocentral-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setVisible(!localStorage.getItem(storageKey));
      } catch {
        setVisible(true);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  function choose(value: "accepted" | "necessary") {
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The choice can only last for this visit if storage is disabled.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside aria-label="Pliki cookie" className="fixed bottom-3 inset-x-3 z-[100] max-w-4xl mx-auto bg-navy-900 text-white rounded-xl shadow-xl p-4 border border-white/20 flex flex-col md:flex-row md:items-center gap-3 max-h-[85dvh] overflow-auto">
      <p className="text-sm leading-relaxed pr-8 md:pr-0">
        Używamy plików cookie do działania strony i, za Twoją zgodą, do analizy ruchu.{" "}
        <Link href="/privacy-policy" className="text-mint-300 underline">Polityka prywatności</Link>
      </p>
      <button onClick={() => setVisible(false)} className="absolute right-1 top-1 md:static md:order-last p-2" aria-label="Zamknij">
        <X size={20} />
      </button>
      <div className="grid grid-cols-2 gap-2 shrink-0 text-sm font-semibold">
        <button onClick={() => choose("necessary")} className="px-2 py-2 min-h-11 rounded-lg bg-white/10 hover:bg-white/20">
          Tylko niezbędne
        </button>
        <button onClick={() => choose("accepted")} className="px-2 py-2 min-h-11 rounded-lg bg-mint-500 text-navy-900 hover:bg-mint-400">
          Akceptuj wszystkie
        </button>
      </div>
    </aside>
  );
}

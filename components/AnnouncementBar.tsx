"use client";

import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-brand-announce text-white text-xs tracking-[0.18em] py-2.5 text-center uppercase">
      Now booking mountain sessions for 2025/26
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-lg leading-none transition-colors"
        aria-label="Dismiss announcement"
      >
        ×
      </button>
    </div>
  );
}

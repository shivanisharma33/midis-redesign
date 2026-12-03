"use client";

import { useEffect, useState } from "react";

const parts = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [["Days", Math.floor(s / 86400)], ["Hours", Math.floor((s % 86400) / 3600)], ["Minutes", Math.floor((s % 3600) / 60)], ["Seconds", s % 60]] as const;
};

export function Countdown({ target }: { target: string }) {
  const end = new Date(target).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const f = requestAnimationFrame(tick);
    const t = setInterval(tick, 1000);
    return () => { cancelAnimationFrame(f); clearInterval(t); };
  }, []);
  const p = parts(now === null ? 0 : end - now);
  return (
    <div className="mx-auto grid max-w-[640px] grid-cols-4 gap-3" aria-live="off">
      {p.map(([label, v]) => (
        <div key={label} className="rounded-2xl bg-white/10 px-2 py-5 backdrop-blur-md">
          <span className="block text-[clamp(32px,5vw,56px)] font-semibold tabular-nums leading-none">{now === null ? "--" : String(v).padStart(2, "0")}</span>
          <span className="mt-2 block text-[13px] uppercase tracking-wide text-white/70">{label}</span>
        </div>
      ))}
    </div>
  );
}

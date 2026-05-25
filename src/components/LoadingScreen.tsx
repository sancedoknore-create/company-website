"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1200);
    const removeTimer = setTimeout(() => setRemoved(true), 1800);
    return () => { clearTimeout(timer); clearTimeout(removeTimer); };
  }, []);

  if (removed) return null;

  return (
    <div className={`loading-screen ${hidden ? "hidden" : ""}`} role="status" aria-label="页面加载中">
      <div className="flex flex-col items-center gap-6">
        <div
          className="grid h-20 w-20 place-items-center rounded-3xl bg-cyan-400/15 text-5xl text-cyan-300 ring-1 ring-cyan-300/30 [font-family:HYShangWeiShouShu,serif]"
          style={{ animation: "loading-pulse 1.5s ease-in-out infinite" }}
        >
          叁
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-300" style={{ animation: "loading-pulse 1s ease-in-out infinite" }} />
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-300" style={{ animation: "loading-pulse 1s ease-in-out infinite 0.2s" }} />
          <div className="h-1.5 w-1.5 rounded-full bg-cyan-300" style={{ animation: "loading-pulse 1s ease-in-out infinite 0.4s" }} />
        </div>
      </div>
    </div>
  );
}

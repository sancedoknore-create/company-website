"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function LazyVideo({ src, className, ...props }: { src: string; className?: string } & React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {visible ? (
        <video src={src} className={className} {...props} />
      ) : (
        <div className={className} />
      )}
    </div>
  );
}

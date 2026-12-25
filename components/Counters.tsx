"use client";

import { useEffect, useRef, useState } from "react";

// Change the numbers here
const counters = [
  { to: 570, label: "Students enrolled" },
  { to: 30, label: "Staff members" },
];

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    // Start counting only when the number scrolls into view
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 4000, 1); // 4 seconds
        setValue(Math.max(0, Math.round(progress * to)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [to]);

  return <span ref={ref}>{value}+</span>;
}

export default function Counters() {
  return (
    <section className="bg-maroon-800 py-12 text-white">
      <div className="container-x grid grid-cols-2 gap-6 text-center">
        {counters.map((c) => (
          <div key={c.label}>
            <p className="font-display text-4xl font-bold sm:text-5xl">
              <CountUp to={c.to} />
            </p>
            <p className="mt-2 text-sm text-cream-200">{c.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
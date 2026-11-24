import React, { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../utils/motion";

/**
 * Counts up to the number inside `value` ("100%", "5+", "24h") the first time
 * it scrolls into view, keeping any prefix/suffix text as-is.
 */
const CountUp = ({ value, duration = 1600, className = "" }) => {
  const match = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef(null);
  const [n, setN] = useState(null);

  useEffect(() => {
    if (!match || prefersReducedMotion()) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const target = parseFloat(match[2]);
    const decimals = (match[2].split(".")[1] || "").length;
    let raf = 0;

    const run = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN((target * eased).toFixed(decimals));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {match[1]}
      {n === null ? match[2] : n}
      {match[3]}
    </span>
  );
};

export default CountUp;

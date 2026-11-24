import React, { useRef } from "react";
import { hasFinePointer, prefersReducedMotion } from "../../utils/motion";

/**
 * Wrapper that gently pulls its content toward the cursor ("magnetic" button).
 * Only the wrapper moves, so the child keeps its own hover styles.
 */
const Magnetic = ({ children, strength = 0.28, className = "" }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || !hasFinePointer() || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </span>
  );
};

export default Magnetic;

import React, { useEffect, useState } from "react";

const IG_URL = "https://www.instagram.com/legendaryonehub";

/**
 * Floating Instagram button (right edge, above the chatbot launcher).
 * Animated with transform/opacity only: pop-in entrance, pulsing rings,
 * a periodic wiggle, and a "Follow us" label that slides out on hover
 * (and peeks out once shortly after load). It fades away while the chat
 * window is open so the two never overlap.
 */
const InstagramButton = () => {
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onToggle = (e) => setChatOpen(!!e.detail?.open);
    window.addEventListener("lo-chat-toggle", onToggle);
    return () => window.removeEventListener("lo-chat-toggle", onToggle);
  }, []);

  return (
    <a
      href={IG_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow Legendary One on Instagram"
      className={`lo-ig fixed right-5 bottom-[196px] z-[1190] flex items-center gap-2.5 ${
        chatOpen ? "is-hidden" : ""
      }`}
    >
      <span className="lo-ig-label">Follow us on Instagram</span>
      <span className="lo-ig-btn">
        <span className="lo-ig-ring" />
        <span className="lo-ig-ring lo-ig-ring-2" />
        <svg
          viewBox="0 0 24 24"
          className="relative w-6 h-6"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="0.7" fill="#fff" stroke="none" />
        </svg>
      </span>
    </a>
  );
};

export default InstagramButton;

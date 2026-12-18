import React, { useState, useRef, useEffect, useCallback } from "react";
import NetworkCanvas from "./effects/NetworkCanvas";

const WHATSAPP_URL = "https://wa.me/917904596165";
const WHATSAPP_TEXT = encodeURIComponent(
  "Hi Legendary One! I'd like to discuss a project with your team.",
);

const QUICK_SUGGESTIONS = [
  {
    label: "🌐 What services do you offer?",
    msg: "What IT services does Legendary One provide?",
  },
  {
    label: "🗂️ Show me previous projects",
    msg: "Can you share some of your previous project links and portfolio?",
  },
  {
    label: "💰 How much does a website cost?",
    msg: "What is the approximate cost for building a website or mobile app?",
  },
  {
    label: "🎓 Help with college project",
    msg: "Do you help with college final year projects? What do you provide?",
  },
  {
    label: "📍 Where are you located?",
    msg: "Where is Legendary One located and do you work with international clients?",
  },
  {
    label: "🚀 How fast can you deliver?",
    msg: "What are your typical project timelines and how do you ensure on-time delivery?",
  },
];

// ── Helpers ──────────────────────────────────────────────────────────
function formatTime(date) {
  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Simple markdown renderer: **bold**, newlines → <br>
function RichText({ text }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <React.Fragment key={li}>
            {parts.map((p, pi) =>
              p.startsWith("**") && p.endsWith("**") ? (
                <strong key={pi}>{p.slice(2, -2)}</strong>
              ) : (
                <span key={pi}>{p}</span>
              ),
            )}
            {li < lines.length - 1 && <br />}
          </React.Fragment>
        );
      })}
    </>
  );
}

// Ids of bot messages that have already finished their typewriter reveal,
// so reopening the chat window doesn't replay them.
const typedIds = new Set();

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Reveals text word-by-word; keeps **bold** markers balanced mid-reveal.
const TypewriterText = ({ id, text, onTick, onDone }) => {
  const words = React.useMemo(() => text.split(/(\s+)/), [text]);
  const skip = typedIds.has(id) || prefersReducedMotion();
  const [count, setCount] = useState(skip ? words.length : 0);

  useEffect(() => {
    if (count >= words.length) {
      typedIds.add(id);
      onDone?.();
      return;
    }
    const t = setTimeout(
      () => {
        setCount((c) => c + 1);
        onTick?.();
      },
      /\s/.test(words[count]) ? 0 : 30,
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, words.length]);

  let shown = words.slice(0, count).join("");
  if ((shown.match(/\*\*/g) || []).length % 2) shown += "**";
  return <RichText text={shown} />;
};

// ── Sub-components ────────────────────────────────────────────────────
const STATUSES = ["Online now", "Replies instantly", "AI link active"];

const StatusTicker = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % STATUSES.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <span key={i} className="lo-status inline-block">
      {STATUSES[i]}
    </span>
  );
};

const TypingDots = () => (
  <div className="flex items-center gap-1.5 px-4 py-3">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        style={{ animationDelay: `${i * 0.15}s` }}
        className="w-2 h-2 rounded-full bg-azure/70 lo-wave"
      />
    ))}
  </div>
);

const BotAvatar = ({ size = "sm" }) => (
  <img
    src="/logo.png"
    alt="Legendary One"
    className={`flex-shrink-0 rounded-full shadow-md object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] ${
      size === "sm" ? "w-7 h-7" : "w-9 h-9"
    }`}
    style={{ filter: "brightness(1.05)" }}
  />
);

const WhatsAppCard = ({ slim = false }) => (
  <a
    href={`${WHATSAPP_URL}?text=${WHATSAPP_TEXT}`}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center gap-3 bg-gradient-to-r from-[#1DAA61] to-[#128C7E] rounded-xl text-white font-medium shadow-lg hover:shadow-green-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group ${
      slim ? "px-3 py-2.5 text-xs" : "px-4 py-3 text-sm mt-2"
    }`}
  >
    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
      <svg
        className="w-4.5 h-4.5 w-[18px] h-[18px]"
        fill="white"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </div>
    <div className="flex-1 min-w-0">
      <div className="font-semibold leading-tight">
        Chat with our expert team
      </div>
      <div className="opacity-80 font-normal leading-tight mt-0.5">
        +91 7904596165 · Replies in minutes
      </div>
    </div>
    <svg
      className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition-transform flex-shrink-0"
      fill="none"
      stroke="white"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M9 5l7 7-7 7"
      />
    </svg>
  </a>
);

const MessageBubble = ({ msg, onTick }) => {
  const isBot = msg.role === "bot";
  const [done, setDone] = useState(!msg.typewriter || typedIds.has(msg.id));

  // When the WhatsApp card appears after the reply finishes typing, the
  // bubble grows — keep the chat scrolled so the card isn't clipped.
  useEffect(() => {
    if (done && msg.showWhatsApp) onTick?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (isBot) {
    return (
      <div className="flex items-end gap-1.5 max-w-[88%] lo-msg-left">
        <BotAvatar />
        <div>
          <div className="lo-glass text-slate-100 rounded-2xl rounded-bl-sm px-3 py-2 text-xs leading-relaxed shadow-[0_0_18px_rgba(42,127,255,0.18)]">
            {msg.typewriter ? (
              <TypewriterText
                id={msg.id}
                text={msg.text}
                onTick={onTick}
                onDone={() => setDone(true)}
              />
            ) : (
              <RichText text={msg.text} />
            )}
          </div>
          {msg.showWhatsApp && done && (
            <div className="lo-pop">
              <WhatsAppCard slim />
            </div>
          )}
          <div className="text-[9px] text-slate-400 mt-0.5 ml-1">
            {formatTime(msg.time)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-1.5 max-w-[84%] ml-auto flex-row-reverse lo-msg-right">
      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-azure to-llime flex-shrink-0 flex items-center justify-center">
        <svg
          className="w-2.5 h-2.5 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
        </svg>
      </div>
      <div>
        <div className="bg-gradient-to-br from-azure to-blue-600 text-white rounded-2xl rounded-br-sm px-3 py-2 text-xs leading-relaxed shadow-[0_4px_18px_rgba(42,127,255,0.45)]">
          <RichText text={msg.text} />
        </div>
        <div className="text-[9px] text-slate-400 mt-0.5 mr-1 text-right">
          {formatTime(msg.time)}
        </div>
      </div>
    </div>
  );
};

// ── Futuristic animated backdrop (purely decorative) ───────────────────
const TECH_GLYPHS = [
  { t: "</>", x: 8, d: 14, s: 0 },
  { t: "{ }", x: 24, d: 18, s: 3 },
  { t: "01", x: 40, d: 12, s: 6 },
  { t: "AI", x: 56, d: 16, s: 1 },
  { t: "#!", x: 70, d: 20, s: 8 },
  { t: "</>", x: 84, d: 15, s: 5 },
  { t: "10", x: 16, d: 17, s: 10 },
  { t: "( )", x: 48, d: 19, s: 12 },
  { t: "=>", x: 78, d: 13, s: 9 },
  { t: "[ ]", x: 32, d: 21, s: 15 },
];

const TechBackground = ({ hostRef }) => (
  <div
    aria-hidden="true"
    className="absolute inset-0 overflow-hidden pointer-events-none select-none"
  >
    {/* Aurora glow */}
    <div className="lo-aurora lo-aurora-a" />
    <div className="lo-aurora lo-aurora-b" />
    <div className="lo-aurora lo-aurora-c" />

    {/* Retro-futuristic perspective grid floor */}
    <div className="lo-floor-wrap">
      <div className="lo-floor" />
    </div>

    {/* Interactive neural network */}
    <NetworkCanvas theme="dark" density={9000} maxNodes={30} linkDist={95} fps={30} />

    {/* Rising code glyphs */}
    {TECH_GLYPHS.map((g, i) => (
      <span
        key={i}
        className="lo-glyph absolute font-mono font-bold"
        style={{
          left: `${g.x}%`,
          animationDuration: `${g.d}s`,
          animationDelay: `-${g.s}s`,
        }}
      >
        {g.t}
      </span>
    ))}

    {/* Scan line + depth vignette */}
    <div className="lo-scan absolute left-0 right-0" />
    <div className="lo-vignette absolute inset-0" />

    {/* HUD corner brackets */}
    <span className="lo-corner top-2 left-2 border-t-2 border-l-2 rounded-tl-md" />
    <span className="lo-corner top-2 right-2 border-t-2 border-r-2 rounded-tr-md" />
    <span className="lo-corner bottom-2 left-2 border-b-2 border-l-2 rounded-bl-md" />
    <span className="lo-corner bottom-2 right-2 border-b-2 border-r-2 rounded-br-md" />
  </div>
);

// ── Main ChatBot Component ────────────────────────────────────────────
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [unread, setUnread] = useState(1);
  const [hasOpened, setHasOpened] = useState(false);
  const [sendFly, setSendFly] = useState(false);
  const bgHostRef = useRef(null);

  const messagesEndRef = useRef(null);
  const messagesBoxRef = useRef(null);
  const scrollToBottom = useCallback(() => {
    const el = messagesBoxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);
  const inputRef = useRef(null);
  const conversationRef = useRef([]); // track messages for API

  // Initial greeting
  useEffect(() => {
    const greeting = {
      id: "init",
      role: "bot",
      text: "👋 Hey! I'm **Leo**, your AI guide to Legendary One!\n\nWe build websites, mobile apps, software, e-commerce stores, and much more — for startups, businesses, and students across India & globally. 🌍\n\nHow can I help you today?",
      time: new Date(),
      showWhatsApp: false,
      typewriter: true,
    };
    setMessages([greeting]);
  }, []);

  // Auto-scroll
  useEffect(() => {
    // Scroll only the message list. scrollIntoView() also scrolls every
    // ancestor — the whole page and the chat window itself — which pushed the
    // header out of view and made the site jump to the bottom.
    const box = messagesBoxRef.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input & clear unread when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 320);
      setUnread(0);
    }
  }, [isOpen]);

  const openChat = useCallback(() => {
    window.dispatchEvent(new CustomEvent("lo-chat-toggle", { detail: { open: true } }));
    setIsOpen(true);
    setHasOpened(true);
    requestAnimationFrame(() => {
      setTimeout(() => setIsVisible(true), 10);
    });
  }, []);

  const closeChat = useCallback(() => {
    window.dispatchEvent(new CustomEvent("lo-chat-toggle", { detail: { open: false } }));
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 300);
  }, []);

  const toggleChat = useCallback(() => {
    if (isOpen) closeChat();
    else openChat();
  }, [isOpen, openChat, closeChat]);

  const sendMessage = useCallback(
    async (text) => {
      if (!text.trim() || isTyping) return;

      const userMsg = {
        id: Date.now(),
        role: "user",
        text: text.trim(),
        time: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setSendFly(true);
      setTimeout(() => setSendFly(false), 600);
      setInput("");
      setShowSuggestions(false);
      setIsTyping(true);

      // Build conversation history for API
      const history = conversationRef.current.slice(-8).map((m) => ({
        role: m.role === "bot" ? "assistant" : "user",
        content: m.text,
      }));

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...history, { role: "user", content: text.trim() }],
          }),
        });

        if (!res.ok) throw new Error("API error");

        const data = await res.json();

        const botMsg = {
          id: Date.now() + 1,
          role: "bot",
          text: data.reply,
          time: new Date(),
          showWhatsApp: data.needsWhatsApp,
          typewriter: true,
        };

        setMessages((prev) => [...prev, botMsg]);
        conversationRef.current = [
          ...conversationRef.current,
          { role: "user", text: text.trim() },
          { role: "bot", text: data.reply },
        ];
      } catch {
        const errMsg = {
          id: Date.now() + 1,
          role: "bot",
          text: "I hit a little snag 😅 But our expert team is available right now on WhatsApp and would love to help you directly!",
          time: new Date(),
          showWhatsApp: true,
          typewriter: true,
        };
        setMessages((prev) => [...prev, errMsg]);
      } finally {
        setIsTyping(false);
      }
    },
    [isTyping],
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleSuggestion = (msg) => {
    setInput("");
    sendMessage(msg);
  };

  return (
    <>
      {/* ── Chat Window ──────────────────────────────────────────── */}
      {isOpen && (
        <div
          style={{
            // Never taller than the space above the launcher button, so the
            // header can't be pushed off the top of short viewports.
            height: "min(clamp(420px, 60vh, 520px), calc(100vh - 168px))",
            maxHeight: "calc(100dvh - 168px)",
            // "clip" (unlike "hidden") can never be scrolled, not even by
            // focus() or scrollIntoView(); falls back to overflow-hidden.
            overflow: "clip",
            transform: isVisible
              ? "translateY(0) scale(1)"
              : "translateY(24px) scale(0.95)",
            opacity: isVisible ? 1 : 0,
            transition:
              "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), opacity 0.25s ease",
          }}
          className="fixed bottom-[156px] right-5 z-[1200] w-[370px] max-w-[calc(100vw-24px)] rounded-2xl shadow-[0_20px_70px_rgba(2,6,23,0.45),0_0_40px_rgba(42,127,255,0.25)] overflow-hidden p-[1.5px]"
        >
          {/* Rotating gradient border */}
          <div className="lo-border-spin" aria-hidden="true" />
          <div
            className="relative h-full w-full rounded-[14px] overflow-hidden flex flex-col bg-[#070d1f]"
            style={{ overflow: "clip" }}
          >
            {/* Header */}
            <div className="flex-shrink-0 bg-gradient-to-r from-[#0F172A] via-[#1e3a5f] to-[#0F172A] px-4 py-3 flex items-center gap-3 relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-azure/10 via-transparent to-llime/10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-azure/40 via-llime/40 to-azure/40 lo-shimmer" />
              <div className="absolute inset-0 pointer-events-none lo-sheen" />

              <div className="relative flex-shrink-0 lo-pop">
                <BotAvatar size="lg" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full bg-llime animate-ping opacity-75" />
                  <span className="absolute inset-0 rounded-full bg-llime border-2 border-[#0F172A]" />
                </span>
              </div>

              <div className="flex-1 min-w-0 lo-fade-up">
                <div className="text-white font-bold text-sm leading-tight">
                  Leo — AI Assistant
                </div>
                <div className="text-cyan-200/80 text-[11px] leading-tight mt-0.5 flex items-center gap-1.5 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-llime animate-pulse inline-block" />
                  <StatusTicker />
                </div>
              </div>

              {/* Header actions */}
              <div className="flex items-center gap-1">
                <a
                  href={`${WHATSAPP_URL}?text=${WHATSAPP_TEXT}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#25D366]/20 hover:scale-110 active:scale-95 flex items-center justify-center transition-all duration-150"
                >
                  <svg className="w-4 h-4" fill="#25D366" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
                <button
                  onClick={closeChat}
                  aria-label="Close chat"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-red-500/20 text-slate-400 hover:text-red-400 hover:rotate-90 active:scale-90 flex items-center justify-center transition-all duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={bgHostRef}
              className="relative flex-1 min-h-0 overflow-hidden"
              style={{
                overflow: "clip",
                background:
                  "radial-gradient(120% 80% at 50% 0%, #0f2147 0%, #070d1f 55%, #050913 100%)",
              }}
            >
              <TechBackground hostRef={bgHostRef} />
              <div
                ref={messagesBoxRef}
                className="relative z-10 h-full overflow-y-auto px-4 py-4 flex flex-col gap-4 scroll-smooth"
              >
                {messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    msg={msg}
                    onTick={scrollToBottom}
                  />
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex items-end gap-2 lo-msg-left">
                    <BotAvatar />
                    <div className="lo-glass rounded-2xl rounded-bl-sm shadow-[0_0_18px_rgba(42,127,255,0.18)]">
                      <TypingDots />
                    </div>
                  </div>
                )}

                {/* Quick suggestions */}
                {showSuggestions && messages.length <= 1 && !isTyping && (
                  <div className="mt-1">
                    <p className="text-[10px] text-cyan-300/70 font-mono font-medium uppercase tracking-[0.18em] mb-1.5 ml-1">
                      &gt; quick questions<span className="lo-caret">_</span>
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {QUICK_SUGGESTIONS.map((s, i) => (
                        <button
                          key={s.label}
                          onClick={() => handleSuggestion(s.msg)}
                          style={{ animationDelay: `${0.5 + i * 0.09}s` }}
                          className="lo-chip lo-glass text-left px-3 py-1.5 rounded-lg hover:bg-azure/20 hover:border-cyan-300/50 text-xs text-slate-100 font-medium transition-all duration-150 hover:translate-x-1 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)] active:scale-[0.98]"
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Bar */}
            <div className="flex-shrink-0 px-3 py-3 bg-[#0a1226] border-t border-cyan-400/15 shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
              <div className="flex items-end gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 focus-within:border-cyan-300/60 focus-within:shadow-[0_0_0_3px_rgba(34,211,238,0.12),0_0_18px_rgba(34,211,238,0.18)] transition-all duration-200">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about our IT services…"
                  rows={1}
                  maxLength={400}
                  disabled={isTyping}
                  className="flex-1 bg-transparent text-white text-sm placeholder-slate-500 focus:outline-none resize-none py-1.5 max-h-[80px] leading-snug disabled:opacity-50"
                  style={{ height: "auto" }}
                  onInput={(e) => {
                    e.target.style.height = "auto";
                    e.target.style.height =
                      Math.min(e.target.scrollHeight, 80) + "px";
                  }}
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isTyping}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-azure to-blue-600 text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:from-azure-dark hover:to-blue-700 hover:shadow-md hover:shadow-azure/30 active:scale-95 transition-all duration-150 flex-shrink-0 mb-0.5"
                >
                  {isTyping ? (
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className={`w-4 h-4 translate-x-px ${sendFly ? "lo-send-fly" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  )}
                </button>
              </div>
              <div className="lo-short-hide flex items-center justify-between mt-2 px-1">
                <span className="text-[10px] text-slate-500">
                  Powered by{" "}
                  <span className="font-semibold text-cyan-300/80">
                    Legendary One AI
                  </span>
                </span>
                <a
                  href={`${WHATSAPP_URL}?text=${WHATSAPP_TEXT}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-[#25D366] font-semibold hover:underline flex items-center gap-1"
                >
                  <svg
                    className="w-2.5 h-2.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Talk to a human
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Trigger Button ───────────────────────────────── */}
      <div className="fixed bottom-[88px] right-5 z-[1201] flex flex-col items-end gap-2">
        {/* Tooltip label — shown before first open */}
        {!hasOpened && (
          <div
            style={{
              animation: "slideInRight 0.4s ease 1s both",
            }}
            className="bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap pointer-events-none select-none border border-azure/30"
          >
            👋 Ask Leo anything!
          </div>
        )}

        {/* Main button (wrapper floats; orbit ring circles the button) */}
        <div className={`relative ${!isOpen ? "lo-float" : ""}`}>
          {!isOpen && (
            <span
              aria-hidden="true"
              className="lo-orbit absolute -inset-1.5 rounded-full pointer-events-none"
              style={{ border: "1.5px dashed rgba(34,211,238,0.55)" }}
            >
              <span className="absolute -top-[3px] left-1/2 -ml-[3px] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.9)]" />
            </span>
          )}
          <button
            onClick={toggleChat}
            aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
            className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_28px_rgba(42,127,255,0.45)] hover:shadow-[0_12px_40px_rgba(42,127,255,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-95 transition-all duration-200 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0F172A 0%, #2A7FFF 100%)",
            }}
          >
            {/* Animated ring */}
            {!isOpen && (
              <span
                className="absolute inset-0 rounded-full animate-ping"
                style={{
                  background: "rgba(42,127,255,0.3)",
                  animationDuration: "2.5s",
                }}
              />
            )}

            {/* Gradient overlay */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-azure/20 via-transparent to-llime/10 pointer-events-none" />

            {/* Icon — toggles between logo and close */}
            <span
              key={isOpen ? "open" : "closed"}
              className="relative flex items-center justify-center lo-icon-swap"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <img
                  src="/logo.png"
                  alt="Legendary One"
                  className="w-8 h-8 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
                  style={{ filter: "brightness(1.1)" }}
                />
              )}
            </span>

            {/* Unread badge */}
            {unread > 0 && !isOpen && (
              <span className="lo-badge absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-llime text-navy text-[10px] font-black flex items-center justify-center shadow-md border-2 border-navy">
                {unread}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Chatbot animations */}
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(12px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes loMsgLeft {
          from { opacity: 0; transform: translateX(-14px) scale(0.92); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes loMsgRight {
          from { opacity: 0; transform: translateX(14px) scale(0.92); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes loPop {
          0%   { opacity: 0; transform: scale(0.6); }
          70%  { opacity: 1; transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes loFadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes loWave {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30%           { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes loFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-5px); }
        }
        @keyframes loIconSwap {
          from { opacity: 0; transform: rotate(-90deg) scale(0.4); }
          to   { opacity: 1; transform: rotate(0) scale(1); }
        }
        @keyframes loBadge {
          0%   { transform: scale(0); }
          60%  { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        @keyframes loBadgePulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(163,230,53,0.6); }
          50%      { box-shadow: 0 0 0 6px rgba(163,230,53,0); }
        }
        @keyframes loShimmer {
          0%   { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        @keyframes loSheen {
          0%   { transform: translateX(-120%); }
          60%, 100% { transform: translateX(120%); }
        }
        @keyframes loSendFly {
          0%   { transform: translate(0,0) scale(1); opacity: 1; }
          45%  { transform: translate(14px,-14px) scale(0.7); opacity: 0; }
          46%  { transform: translate(-14px,14px) scale(0.7); opacity: 0; }
          100% { transform: translate(0,0) scale(1); opacity: 1; }
        }
        @keyframes loGlow {
          0%, 100% { box-shadow: 0 4px 14px rgba(29,170,97,0.25); }
          50%      { box-shadow: 0 4px 20px rgba(29,170,97,0.55); }
        }

        .lo-msg-left  { animation: loMsgLeft 0.35s cubic-bezier(0.22,1,0.36,1) both; }
        .lo-msg-right { animation: loMsgRight 0.35s cubic-bezier(0.22,1,0.36,1) both; }
        .lo-pop       { animation: loPop 0.4s cubic-bezier(0.34,1.56,0.64,1) both; }
        .lo-fade-up   { animation: loFadeUp 0.45s ease 0.15s both; }
        .lo-chip      { animation: loFadeUp 0.4s cubic-bezier(0.22,1,0.36,1) backwards; }
        .lo-wave      { animation: loWave 1.1s ease-in-out infinite; }
        .lo-float     { animation: loFloat 3.2s ease-in-out infinite; }
        .lo-icon-swap { animation: loIconSwap 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }
        .lo-badge     { animation: loBadge 0.5s cubic-bezier(0.34,1.56,0.64,1) both, loBadgePulse 2s ease-in-out 0.6s infinite; }
        .lo-shimmer   { background-size: 200% 100%; animation: loShimmer 3s linear infinite; }
        .lo-sheen {
          background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%);
          animation: loSheen 5s ease-in-out infinite;
        }
        .lo-send-fly  { animation: loSendFly 0.55s ease both; }

        @keyframes loAurora {
          0%, 100% { transform: translate(0,0) scale(1); }
          33%      { transform: translate(28px,-20px) scale(1.18); }
          66%      { transform: translate(-20px,18px) scale(0.9); }
        }
        @keyframes loFloor {
          from { background-position: 0 0; }
          to   { background-position: 0 34px; }
        }
        @keyframes loGlyph {
          0%   { transform: translateY(0) rotate(-6deg); opacity: 0; }
          15%  { opacity: 0.32; }
          85%  { opacity: 0.32; }
          100% { transform: translateY(-460px) rotate(6deg); opacity: 0; }
        }
        @keyframes loScan {
          0%   { transform: translateY(-40px); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(560px); opacity: 0; }
        }
        @keyframes loCorner {
          0%, 100% { opacity: 0.35; }
          50%      { opacity: 1; }
        }
        @keyframes loBorderSpin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes loOrbit {
          to { transform: rotate(360deg); }
        }
        @keyframes loStatus {
          0%   { opacity: 0; transform: translateY(6px); }
          12%  { opacity: 1; transform: translateY(0); }
          88%  { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-6px); }
        }
        @keyframes loCaret {
          0%, 100% { opacity: 1; }
          50%      { opacity: 0; }
        }

        .lo-aurora { position: absolute; border-radius: 9999px; }
        .lo-aurora-a {
          width: 190px; height: 190px; top: -60px; left: -50px;
          background: radial-gradient(closest-side, rgba(42,127,255,0.5), rgba(42,127,255,0));
          animation: loAurora 12s ease-in-out infinite;
        }
        .lo-aurora-b {
          width: 170px; height: 170px; top: 28%; right: -70px;
          background: radial-gradient(closest-side, rgba(124,58,237,0.42), rgba(124,58,237,0));
          animation: loAurora 15s ease-in-out -5s infinite;
        }
        .lo-aurora-c {
          width: 200px; height: 140px; bottom: -50px; left: 25%;
          background: radial-gradient(closest-side, rgba(34,211,238,0.32), rgba(34,211,238,0));
          animation: loAurora 13s ease-in-out -8s infinite;
        }
        .lo-floor-wrap {
          position: absolute; left: 0; right: 0; bottom: 0; height: 46%;
          perspective: 240px; overflow: hidden;
          -webkit-mask-image: linear-gradient(to top, #000 15%, transparent 100%);
          mask-image: linear-gradient(to top, #000 15%, transparent 100%);
        }
        .lo-floor {
          position: absolute; left: -60%; right: -60%; top: 0; bottom: -30%;
          transform-origin: 50% 0; transform: rotateX(62deg);
          background-image:
            linear-gradient(rgba(34,211,238,0.34) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.34) 1px, transparent 1px);
          background-size: 34px 34px;
          animation: loFloor 1.8s linear infinite;
        }
        .lo-glyph {
          bottom: -24px; font-size: 13px; color: #67e8f9; opacity: 0;
          animation: loGlyph 16s linear infinite;
          will-change: transform, opacity;
        }
        .lo-scan {
          top: 0; height: 38px;
          background: linear-gradient(180deg, transparent, rgba(34,211,238,0.10), transparent);
          border-bottom: 1px solid rgba(34,211,238,0.22);
          animation: loScan 7s ease-in-out infinite;
        }
        .lo-vignette {
          background: radial-gradient(ellipse at center, transparent 55%, rgba(2,6,23,0.55) 100%);
        }
        .lo-corner {
          position: absolute; width: 14px; height: 14px;
          border-color: rgba(34,211,238,0.7);
          animation: loCorner 3s ease-in-out infinite;
        }
        .lo-border-spin {
          position: absolute; top: 50%; left: 50%; width: 220%; aspect-ratio: 1 / 1;
          transform: translate(-50%, -50%);
          background: conic-gradient(from 0deg, #2A7FFF, #22d3ee, #a3e635, #7c3aed, #2A7FFF);
          animation: loBorderSpin 6s linear infinite;
        }
        @media (max-height: 560px) {
          .lo-short-hide { display: none; }
        }
        .lo-orbit { animation: loOrbit 4s linear infinite; }
        .lo-status { animation: loStatus 3.2s ease-in-out infinite; }
        .lo-caret { animation: loCaret 1s steps(1) infinite; }
        .lo-glass {
          background: linear-gradient(135deg, rgba(30,48,92,0.78), rgba(18,30,62,0.7));
          border: 1px solid rgba(255,255,255,0.12);
        }

        .lo-msg-left a[href*="wa.me"] { animation: loGlow 2.4s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .lo-msg-left, .lo-msg-right, .lo-pop, .lo-fade-up, .lo-chip,
          .lo-wave, .lo-float, .lo-icon-swap, .lo-badge, .lo-shimmer,
          .lo-sheen, .lo-send-fly, .lo-msg-left a[href*="wa.me"],
          .lo-aurora, .lo-floor, .lo-glyph, .lo-scan, .lo-corner,
          .lo-border-spin, .lo-orbit, .lo-status, .lo-caret {
            animation: none !important;
          }
          .lo-scan { display: none; }
        }
      `}</style>
    </>
  );
};

export default ChatBot;

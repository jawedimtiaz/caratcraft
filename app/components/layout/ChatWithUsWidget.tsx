import * as React from "react";

export interface ChatMessage {
  id: string;
  sender: "concierge" | "visitor";
  authorLabel: string;
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-welcome-1",
    sender: "concierge",
    authorLabel: "Atelier Concierge",
    text: "Welcome to Jawed Jewellers. Send us an inquiry regarding diamond specifications, bespoke ring sizing, BIS hallmarking, or private showroom appointments.",
    timestamp: "Just now",
  },
];

const QUICK_INQUIRY_TOPICS: { id: string; label: string; prompt: string }[] = [
  {
    id: "sizing",
    label: "Ring Sizing Help",
    prompt: "I would like assistance confirming my Indian ring size for an 18KT diamond band.",
  },
  {
    id: "hallmark",
    label: "BIS Hallmark & Assay",
    prompt: "Can you share details on the 6-digit BIS HUID hallmark and solitaire certification?",
  },
  {
    id: "appointment",
    label: "Showroom Viewing",
    prompt: "I would like to schedule a private viewing at the Mumbai or New Delhi showroom.",
  },
];

function buildSimulatedConciergeReply(inquiryText: string, contactInfo: string): string {
  const lower = inquiryText.toLowerCase();
  const contactAck = contactInfo.trim()
    ? ` We have also noted your contact details (${contactInfo.trim()}) in this demonstration session.`
    : "";

  if (lower.includes("size") || lower.includes("ring")) {
    return `Thank you for your sizing inquiry. Our master goldsmiths craft Indian ring sizes 8 through 22 with complimentary first-time resizing within 30 days.${contactAck}`;
  }
  if (lower.includes("hallmark") || lower.includes("bis") || lower.includes("certificate") || lower.includes("diamond")) {
    return `Every Jawed Jewellers creation carries a laser-inscribed 6-digit BIS HUID hallmark alongside an independent diamond grading dossier (EF-VVS / FG-SI).${contactAck}`;
  }
  if (lower.includes("showroom") || lower.includes("viewing") || lower.includes("appointment")) {
    return `Private viewing salons are available at our Bandra West (Mumbai), Connaught Place (New Delhi), and Indiranagar (Bengaluru) branches.${contactAck}`;
  }
  if (lower.includes("order") || lower.includes("delivery") || lower.includes("ship")) {
    return `All orders ship via 100% insured armored vault logistics (Sequel / BlueDart Valuable Cargo) with OTP-verified handover.${contactAck}`;
  }

  return `Thank you for your inquiry regarding "${inquiryText.slice(0, 64)}". Our demonstration gemological desk has logged your message and provided this instant preview response.${contactAck}`;
}

export const ChatWithUsWidget: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [contactInput, setContactInput] = React.useState("");
  const [messageInput, setMessageInput] = React.useState("");
  const [validationError, setValidationError] = React.useState<string | null>(null);
  const [lastSubmittedNotice, setLastSubmittedNotice] = React.useState<string | null>(null);

  const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const messageInputRef = React.useRef<HTMLInputElement | null>(null);
  const threadEndRef = React.useRef<HTMLDivElement | null>(null);
  const titleId = React.useId();

  // Auto-focus message input when window opens and handle Escape key
  React.useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      messageInputRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Scroll to newest message when messages change
  React.useEffect(() => {
    if (!isOpen) return;
    threadEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isOpen]);

  const submitInquiryText = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setValidationError("Please enter your inquiry message before sending.");
      messageInputRef.current?.focus();
      return;
    }

    setValidationError(null);
    const nowLabel = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const visitorMessage: ChatMessage = {
      id: `msg-visitor-${Date.now()}`,
      sender: "visitor",
      authorLabel: contactInput.trim() || "You",
      text: trimmed,
      timestamp: nowLabel,
    };

    const conciergeReply: ChatMessage = {
      id: `msg-concierge-${Date.now() + 1}`,
      sender: "concierge",
      authorLabel: "Atelier Concierge",
      text: buildSimulatedConciergeReply(trimmed, contactInput),
      timestamp: nowLabel,
    };

    setMessages((prev) => [...prev, visitorMessage, conciergeReply]);
    setMessageInput("");
    setLastSubmittedNotice("Inquiry sent — demonstration concierge reply posted above.");
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitInquiryText(messageInput);
  };

  return (
    <div
      data-testid="chat-with-us-widget"
      className="fixed bottom-20 md:bottom-7 left-4 sm:left-6 z-40 font-sans"
    >
      {/* Expanded Floating Chat Inquiry Window */}
      {isOpen && (
        <div
          id="chat-with-us-window"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          data-testid="chat-with-us-window"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-96 max-h-[78vh] flex flex-col rounded-2xl border border-neutral-200 bg-white shadow-2xl overflow-hidden"
        >
          {/* Window Header */}
          <div className="bg-[#064e3b] text-white px-4 py-3.5 flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                Jawed Jewellers Concierge
              </p>
              <h2
                id={titleId}
                data-testid="chat-with-us-heading"
                className="font-serif text-lg font-bold text-white leading-snug"
              >
                Chat with Us
              </h2>
              <p className="text-[11px] text-emerald-100/90 mt-0.5">
                Send a jewellery or order inquiry (Simulated Demo Desk)
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerBtnRef.current?.focus();
              }}
              aria-label="Close chat window"
              data-testid="chat-with-us-close"
              className="min-w-[38px] min-h-[38px] rounded-lg inline-flex items-center justify-center text-emerald-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Quick Inquiry Prompt Buttons */}
          <div className="px-4 py-2.5 bg-[#FAF8F5] border-b border-neutral-200">
            <p className="text-[11px] font-medium text-neutral-500 mb-1.5">
              Quick inquiry topics:
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_INQUIRY_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => submitInquiryText(topic.prompt)}
                  data-testid={`chat-quick-topic-${topic.id}`}
                  className="min-h-[30px] px-2.5 py-1 rounded-md border border-neutral-300 bg-white hover:border-[#064e3b] hover:text-[#064e3b] text-[11px] font-medium text-neutral-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation Messages List */}
          <div
            data-testid="chat-with-us-messages"
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-3 max-h-64 bg-white"
          >
            {messages.map((msg) => {
              const isVisitor = msg.sender === "visitor";
              return (
                <div
                  key={msg.id}
                  data-testid={`chat-message-${msg.sender}`}
                  className={`flex flex-col ${isVisitor ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-neutral-500 mb-1">
                    <span className="font-semibold text-neutral-700">{msg.authorLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{msg.timestamp}</span>
                  </div>
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed max-w-[88%] ${
                      isVisitor
                        ? "bg-[#064e3b] text-white"
                        : "bg-[#FAF8F5] border border-neutral-200 text-neutral-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}
            <div ref={threadEndRef} />
          </div>

          {/* Inquiry Submission Form */}
          <form
            onSubmit={handleFormSubmit}
            noValidate
            data-testid="chat-with-us-form"
            className="p-3.5 bg-[#FAF8F5] border-t border-neutral-200 space-y-2"
          >
            <div>
              <label htmlFor="chat-with-us-contact" className="sr-only">
                Your Name or Email (Optional)
              </label>
              <input
                id="chat-with-us-contact"
                type="text"
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder="Your name or email (optional)"
                data-testid="chat-with-us-contact-input"
                className="w-full min-h-[36px] px-3 py-1.5 rounded-lg border border-neutral-300 bg-white text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#064e3b] focus:ring-2 focus:ring-[#b45309]"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="chat-with-us-input" className="sr-only">
                Inquiry Message
              </label>
              <input
                ref={messageInputRef}
                id="chat-with-us-input"
                type="text"
                value={messageInput}
                onChange={(e) => {
                  setMessageInput(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Type your inquiry..."
                aria-invalid={Boolean(validationError)}
                data-testid="chat-with-us-input"
                className="flex-1 min-w-0 min-h-[40px] px-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#064e3b] focus:ring-2 focus:ring-[#b45309]"
              />
              <button
                type="submit"
                data-testid="chat-with-us-submit"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#064e3b] hover:bg-[#043327] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309]"
              >
                Send
              </button>
            </div>

            {validationError && (
              <p
                role="alert"
                data-testid="chat-with-us-error"
                className="text-[11px] font-medium text-[#DC2626]"
              >
                {validationError}
              </p>
            )}

            {lastSubmittedNotice && !validationError && (
              <p
                role="status"
                data-testid="chat-with-us-confirmation"
                className="text-[11px] font-medium text-[#064e3b]"
              >
                {lastSubmittedNotice}
              </p>
            )}
          </form>
        </div>
      )}

      {/* Floating Corner Trigger Button */}
      <button
        ref={triggerBtnRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="chat-with-us-window"
        data-testid="chat-with-us-trigger"
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-[#064e3b] hover:bg-[#043327] text-white border border-amber-400/50 shadow-lg transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b45309] focus-visible:ring-offset-2"
      >
        <svg
          className="w-4 h-4 text-amber-300 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        <span className="text-xs font-semibold tracking-wide">
          {isOpen ? "Close Chat" : "Chat with Us"}
        </span>
      </button>
    </div>
  );
};

export default ChatWithUsWidget;

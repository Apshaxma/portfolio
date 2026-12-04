import { Bot, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FALLBACK_REPLY, portfolioReply } from "../knowledge";

type Message = { role: "user" | "assistant"; content: string };

const prompts = [
  "What are his strongest projects?",
  "What internships has he completed?",
  "How can I contact him?",
];
const welcome: Message = {
  role: "assistant",
  content:
    "Ask about Ashutosh’s projects, evaluation results, internship experience or how to get in touch.",
};

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function send(question: string) {
    const content = question.trim();
    if (!content) return;
    // The browser only uses release-versioned local answers. The hosted
    // deployment still serves an older knowledge contract.
    const reply = portfolioReply(content) ?? FALLBACK_REPLY;
    setInput("");
    setMessages((history) => [
      ...history,
      { role: "user", content },
      { role: "assistant", content: reply },
    ]);
  }

  return (
    <div
      className="assistant-widget"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") close();
      }}
    >
      {open && (
        <section
          className="assistant-panel"
          id="portfolio-assistant"
          aria-labelledby="assistant-title"
        >
          <header>
            <Bot size={20} aria-hidden="true" />
            <h2 id="assistant-title">Portfolio assistant</h2>
            <button
              type="button"
              className="icon-button"
              onClick={close}
              aria-label="Close assistant"
            >
              <X size={19} />
            </button>
          </header>
          <div
            className="assistant-log"
            ref={log}
            tabIndex={0}
            role="log"
            aria-label="Conversation"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <p key={index} className={message.role}>
                <span className="sr-only">
                  {message.role === "user" ? "You: " : "Assistant: "}
                </span>
                {message.content}
              </p>
            ))}
          </div>
          {messages.length === 1 && (
            <div className="assistant-prompts">
              {prompts.map((prompt) => (
                <button type="button" onClick={() => send(prompt)} key={prompt}>
                  {prompt}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <input
              ref={field}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Ask about the portfolio"
              placeholder="Ask about the portfolio"
              maxLength={1000}
            />
            <button
              type="submit"
              className="button button-primary"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={launcher}
        className="assistant-launcher"
        type="button"
        aria-expanded={open}
        aria-controls={open ? "portfolio-assistant" : undefined}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Bot size={22} aria-hidden="true" />
        <span>{open ? "Hide assistant" : "Ask portfolio"}</span>
      </button>
    </div>
  );
}

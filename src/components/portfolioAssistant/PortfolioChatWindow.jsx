import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import SuggestedQuestions from "./SuggestedQuestions";
import TypingIndicator from "./TypingIndicator";

const PortfolioChatWindow = ({
  onClose,
  messages,
  isLoading,
  error,
  sendMessage,
  clearConversation,
}) => {
  const transcriptRef = useRef(null);

  useEffect(() => {
    transcriptRef.current?.scrollTo({
      top: transcriptRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading, error]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.section
      className="portfolio-chat-window"
      role="dialog"
      aria-modal="false"
      aria-labelledby="portfolio-chat-title"
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <header className="portfolio-chat-header">
        <div className="portfolio-chat-avatar" aria-hidden="true">
          V<span>.</span>
        </div>
        <div className="portfolio-chat-heading">
          <h2 id="portfolio-chat-title">Venkat AI</h2>
          <p><span className="portfolio-chat-status-dot" /> Portfolio assistant</p>
        </div>
        <button
          type="button"
          className="portfolio-chat-icon-button"
          aria-label="Clear conversation"
          title="Clear conversation"
          onClick={clearConversation}
          disabled={isLoading}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
          </svg>
        </button>
        <button
          type="button"
          className="portfolio-chat-icon-button"
          aria-label="Close chat"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </header>

      <div className="portfolio-chat-intro">
        <span>VENKAT&apos;S DIGITAL REPRESENTATIVE</span>
        <p>Ask me about his experience, skills, or recent work.</p>
      </div>

      <div className="portfolio-chat-transcript" ref={transcriptRef} aria-live="polite">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {messages.length === 1 && !isLoading && (
          <SuggestedQuestions onSelect={sendMessage} />
        )}
        {isLoading && <TypingIndicator />}
        {error && (
          <p className="portfolio-chat-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="portfolio-chat-bottom">
        <ChatInput onSend={sendMessage} disabled={isLoading} />
        <a className="portfolio-chat-contact" href="#contact" onClick={onClose}>
          <span>Recruiting or have an opportunity?</span>
          <strong>Contact Venkat <span aria-hidden="true">↗</span></strong>
        </a>
        <p className="portfolio-chat-disclaimer">
          AI-generated answers are based on information in this portfolio.
        </p>
      </div>
    </motion.section>
  );
};

PortfolioChatWindow.propTypes = {
  onClose: PropTypes.func.isRequired,
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      role: PropTypes.oneOf(["assistant", "user"]).isRequired,
      content: PropTypes.string.isRequired,
    })
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
  error: PropTypes.string.isRequired,
  sendMessage: PropTypes.func.isRequired,
  clearConversation: PropTypes.func.isRequired,
};

export default PortfolioChatWindow;

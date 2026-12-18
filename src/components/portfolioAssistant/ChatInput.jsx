import { useState } from "react";
import PropTypes from "prop-types";

const MAX_MESSAGE_LENGTH = 2000;

const ChatInput = ({ onSend, disabled }) => {
  const [value, setValue] = useState("");

  const submitMessage = async (event) => {
    event.preventDefault();
    const message = value.trim();
    if (!message || disabled || message.length > MAX_MESSAGE_LENGTH) return;
    if (await onSend(message)) setValue("");
  };

  return (
    <form className="portfolio-chat-composer" onSubmit={submitMessage}>
      <label className="portfolio-chat-sr-only" htmlFor="portfolio-chat-input">
        Ask Venkat AI a question
      </label>
      <textarea
        id="portfolio-chat-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submitMessage(event);
          }
        }}
        placeholder="Ask about Venkat's experience..."
        maxLength={MAX_MESSAGE_LENGTH}
        rows={1}
        disabled={disabled}
      />
      <button
        type="submit"
        className="portfolio-chat-send"
        aria-label="Send message"
        disabled={disabled || !value.trim()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12 20 4l-5 16-3-7-8-1Zm8 1 8-9" />
        </svg>
      </button>
    </form>
  );
};

ChatInput.propTypes = {
  onSend: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
};

export default ChatInput;

const TypingIndicator = () => (
  <div className="portfolio-chat-message-row is-assistant" role="status" aria-label="Venkat AI is typing">
    <div className="portfolio-chat-message-avatar" aria-hidden="true">V</div>
    <div className="portfolio-chat-typing" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  </div>
);

export default TypingIndicator;

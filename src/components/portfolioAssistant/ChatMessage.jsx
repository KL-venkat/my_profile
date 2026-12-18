import PropTypes from "prop-types";

const ChatMessage = ({ message }) => {
  const isAssistant = message.role === "assistant";

  return (
    <div className={`portfolio-chat-message-row ${isAssistant ? "is-assistant" : "is-user"}`}>
      {isAssistant && (
        <div className="portfolio-chat-message-avatar" aria-hidden="true">V</div>
      )}
      <p className="portfolio-chat-message">{message.content}</p>
    </div>
  );
};

ChatMessage.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.string.isRequired,
    role: PropTypes.oneOf(["assistant", "user"]).isRequired,
    content: PropTypes.string.isRequired,
  }).isRequired,
};

export default ChatMessage;

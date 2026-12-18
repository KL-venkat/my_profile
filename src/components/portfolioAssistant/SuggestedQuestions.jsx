import PropTypes from "prop-types";

const suggestions = [
  "What has Venkat worked on at Epic School Plus?",
  "What frontend technologies does he use?",
  "Tell me about his full-stack experience",
];

const SuggestedQuestions = ({ onSelect }) => (
  <div className="portfolio-chat-suggestions">
    <p>Try asking</p>
    {suggestions.map((question) => (
      <button key={question} type="button" onClick={() => onSelect(question)}>
        {question}
        <span aria-hidden="true">↗</span>
      </button>
    ))}
  </div>
);

SuggestedQuestions.propTypes = {
  onSelect: PropTypes.func.isRequired,
};

export default SuggestedQuestions;

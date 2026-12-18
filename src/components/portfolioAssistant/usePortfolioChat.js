import { useState } from "react";
import { requestPortfolioAnswer } from "../../services/portfolioAssistant";

const welcomeMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I’m Venkat AI — Venkat’s digital professional representative. I can share details about his full-stack experience, React work, and projects. What would you like to know?",
};

const createMessage = (role, content) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  role,
  content,
});

const usePortfolioChat = () => {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (content) => {
    const question = content.trim();
    if (!question || isLoading) return false;

    const userMessage = createMessage("user", question);
    const conversation = [
      ...messages.filter((message) => message.id !== "welcome"),
      userMessage,
    ];
    setMessages((current) => [...current, userMessage]);
    setIsLoading(true);
    setError("");

    try {
      const recentConversation = conversation.slice(-12);
      while (recentConversation[0]?.role !== "user") recentConversation.shift();
      const answer = await requestPortfolioAnswer(
        recentConversation.map(({ role, content: messageContent }) => ({
          role,
          content: messageContent,
        }))
      );
      setMessages((current) => [...current, createMessage("assistant", answer)]);
      return true;
    } catch (requestError) {
      setMessages((current) =>
        current.filter((message) => message.id !== userMessage.id)
      );
      setError(
        requestError.message ||
          "Venkat AI couldn’t connect right now. Please try again or use the contact form."
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const clearConversation = () => {
    if (isLoading) return;
    setMessages([welcomeMessage]);
    setError("");
  };

  return { messages, isLoading, error, sendMessage, clearConversation };
};

export default usePortfolioChat;

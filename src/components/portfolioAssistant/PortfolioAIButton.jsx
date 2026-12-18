import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import usePortfolioChat from "./usePortfolioChat";
import PortfolioChatWindow from "./PortfolioChatWindow";
import "./portfolioAssistant.css";

const PortfolioAIButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chat = usePortfolioChat();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <PortfolioChatWindow
            {...chat}
            onClose={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="portfolio-ai-launcher"
        aria-label={isOpen ? "Close Venkat AI chat" : "Open Venkat AI chat"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        {isOpen ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.86L3.5 20.5l4.3-1.15A8.5 8.5 0 1 0 12 3.5Z" />
              <path d="M8.5 12h.01M12 12h.01m3.5 0h.01" />
            </svg>
            <span className="portfolio-ai-launcher-label">Ask Venkat's AI</span>
          </>
        )}
      </motion.button>
    </>
  );
};

export default PortfolioAIButton;

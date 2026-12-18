const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || "/api/chat";
const LOCAL_SETUP_HINT =
  "For local development, run `npm run dev:api` and configure OPENAI_API_KEY in `.env`. For deployment, configure VITE_CHAT_API_URL and the backend's CORS_ORIGINS.";

export const requestPortfolioAnswer = async (messages) => {
  let response;
  try {
    response = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Venkat AI cannot reach its API. Check that the backend is running and that its URL and CORS settings are correct. ${LOCAL_SETUP_HINT}`
      );
    }
    throw error;
  }

  const isJson = response.headers.get("content-type")?.includes("application/json");
  if (!response.ok) {
    if (isJson) {
      const data = await response.json();
      if (typeof data.error === "string" && data.error.trim()) {
        throw new Error(data.error);
      }
    }
    if (response.status === 404) {
      throw new Error(
        `Venkat AI's API endpoint was not found (HTTP 404). ${LOCAL_SETUP_HINT}`
      );
    }
    throw new Error(
      `Venkat AI's API returned HTTP ${response.status}. Check the backend logs and OPENAI_API_KEY. ${LOCAL_SETUP_HINT}`
    );
  }

  if (!isJson) {
    throw new Error("Venkat AI's API returned an invalid response. Check the backend configuration.");
  }

  const data = await response.json();
  if (typeof data.reply !== "string" || !data.reply.trim()) {
    throw new Error("Venkat AI returned an empty response. Please try again.");
  }
  return data.reply.trim();
};

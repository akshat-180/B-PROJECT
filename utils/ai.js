const axios = require("axios");

const askAI = async (question) => {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini", // fast & cheapest
        messages: [
          { role: "user", content: question }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content
      .trim()
      .split(/\s+/)[0];

  } catch (err) {
    console.error("AI ERROR:", err.response?.data || err.message);
    throw new Error("AI service unavailable");
  }
};

module.exports = { askAI };

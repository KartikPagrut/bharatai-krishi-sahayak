const OpenAI = require("openai");

let openai;

try {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "dummy-key"
  });
} catch (error) {
  console.warn("⚠️  OpenAI not configured. Chat features will be disabled.");
}

async function generateReply(prompt) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OpenAI API key not configured");
  }
  
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are BharatAI Krishi Sahayak+, an agricultural AI helping Indian farmers in simple language."
      },
      {
        role: "user",
        content: prompt
      }
    ]
  });

  return response.choices[0].message.content;
}

module.exports = { generateReply };


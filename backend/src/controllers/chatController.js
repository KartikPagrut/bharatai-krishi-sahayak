const { generateReply } = require("../services/aiService");
const { retrieveSchemes } = require("../services/ragService");
const Chat = require("../models/Chat");

exports.handleChat = async (req, res, next) => {
  try {
    const { farmerId, message } = req.body;

    // Get relevant schemes
    let schemes = [];
    try {
      schemes = await retrieveSchemes(message);
    } catch (err) {
      console.log('Scheme retrieval error:', err.message);
    }

    const schemeText = schemes
      .map(s => `${s.name}: ${s.description}`)
      .join("\n");

    const prompt = `
User Question: ${message}

Relevant Government Schemes:
${schemeText}

Respond clearly in simple language.
`;

    let reply;
    try {
      reply = await generateReply(prompt);
    } catch (error) {
      console.log('AI service error, using mock response');
      reply = getMockResponse(message);
    }

    if (farmerId) {
      try {
        await Chat.create({
          farmerId,
          question: message,
          answer: reply
        });
      } catch (err) {
        console.log('Chat save error:', err.message);
      }
    }

    res.json({ reply });

  } catch (error) {
    console.error('Chat controller error:', error);
    next(error);
  }
};

function getMockResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  // Crop-related queries
  if (lowerMessage.includes('wheat') || lowerMessage.includes('crop')) {
    return 'For wheat cultivation, the best sowing time is November to December. Water the crop every 7-10 days. Apply Urea fertilizer after 20 days of sowing. Watch out for aphids and rust diseases. Harvest after 120-150 days.';
  }
  
  // Weather queries
  if (lowerMessage.includes('weather') || lowerMessage.includes('rain')) {
    return 'Please check the Weather Updates section for detailed forecast. I can help you understand how weather affects your crops. If rain is expected, avoid spraying pesticides and delay irrigation.';
  }
  
  // Scheme queries
  if (lowerMessage.includes('scheme') || lowerMessage.includes('subsidy') || lowerMessage.includes('loan')) {
    return 'There are several government schemes available for farmers:\n\n1. PM-KISAN: ₹6000 per year direct benefit\n2. PMFBY: Crop insurance against natural calamities\n3. Kisan Credit Card: Easy loans up to ₹3 lakh\n\nCheck the Government Schemes section for more details and eligibility.';
  }
  
  // Pest queries
  if (lowerMessage.includes('pest') || lowerMessage.includes('disease') || lowerMessage.includes('insect')) {
    return 'Common pest management tips:\n\n1. Regular field monitoring\n2. Use neem-based pesticides for organic control\n3. Spray early morning or evening\n4. Avoid spraying before rain\n5. Maintain field hygiene\n\nFor specific pest issues, consult your local agriculture officer.';
  }
  
  // Fertilizer queries
  if (lowerMessage.includes('fertilizer') || lowerMessage.includes('manure')) {
    return 'Fertilizer recommendations:\n\n1. Use soil testing to determine needs\n2. Apply organic manure before sowing\n3. Split nitrogen application in 2-3 doses\n4. Apply phosphorus at sowing time\n5. Use potash for better crop quality\n\nConsult your local agriculture office for soil-specific advice.';
  }
  
  // Irrigation queries
  if (lowerMessage.includes('irrigation') || lowerMessage.includes('water')) {
    return 'Irrigation tips:\n\n1. Water early morning or evening\n2. Use drip irrigation to save water\n3. Check soil moisture before watering\n4. Avoid over-watering\n5. Consider rainwater harvesting\n\nCheck PMKSY scheme for irrigation subsidies.';
  }
  
  // Default response
  return 'Hello! I am BharatAI Krishi Sahayak+, your farming assistant. I can help you with:\n\n🌾 Crop advice and cultivation tips\n🌦️ Weather-based farming guidance\n🏛️ Government schemes and subsidies\n🐛 Pest and disease management\n💧 Irrigation recommendations\n\nWhat would you like to know?';
}

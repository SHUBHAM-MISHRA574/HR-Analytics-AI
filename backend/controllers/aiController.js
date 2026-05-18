const axios = require('axios');

const getRecommendation = async (req, res) => {
  try {
    const { name, department, skills, performanceScore, experience } = req.body;
    
    // We construct a prompt for the AI based on employee data
    const prompt = `
      You are an HR AI Assistant. Analyze the following employee and provide a short, professional recommendation covering Promotion Recommendation, Employee Ranking, Training Suggestions, and General Feedback.
      
      Employee Details:
      Name: ${name}
      Department: ${department}
      Skills: ${skills.join(', ')}
      Performance Score: ${performanceScore}/100
      Years of Experience: ${experience}
      
      Provide the feedback in a structured JSON format with the following keys:
      "promotion": "string",
      "ranking": "string",
      "training": "string",
      "feedback": "string"
    `;

    // Using OpenRouter API format (compatible with OpenAI)
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo', // Or any free model available on openrouter if preferred, like 'google/gemma-7b-it:free'
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: "json_object" }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000', // Required by OpenRouter
          'X-Title': 'HR System' // Required by OpenRouter
        }
      }
    );

    const aiContent = response.data.choices[0].message.content;
    let parsedContent;
    try {
      parsedContent = JSON.parse(aiContent);
    } catch (e) {
       // fallback if AI didn't return valid JSON
       parsedContent = { feedback: aiContent, promotion: "N/A", ranking: "N/A", training: "N/A" };
    }

    res.json(parsedContent);
  } catch (error) {
    console.error("AI Error:", error.response ? error.response.data : error.message);
    res.status(500).json({ message: 'Error generating AI recommendation', error: error.message });
  }
};

module.exports = { getRecommendation };

const axios = require('axios')

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'demo-key'
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'

// Generate marketing message using Gemini
exports.generateMessage = async (req, res) => {
  try {
    const { productCategory, tone } = req.body

    if (!productCategory) {
      return res.status(400).json({ message: 'Product category is required' })
    }

    const prompt = `Generate a compelling marketing message for a campaign about "${productCategory}". 
    Tone: ${tone}. 
    The message should be engaging, concise, and suitable for email/SMS marketing.
    Keep it to 2-3 sentences maximum.`

    const response = await axios.post(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    })

    const message =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Could not generate message'

    res.json({ message })
  } catch (err) {
    console.error('Gemini API error:', err.message)
    res.status(500).json({ message: 'Failed to generate message' })
  }
}

// Suggest audience based on objective
exports.suggestAudience = async (req, res) => {
  try {
    const { objective, minSpent, minOrders, totalCustomers } = req.body

    if (!objective) {
      return res.status(400).json({ message: 'Campaign objective is required' })
    }

    const prompt = `Based on a CRM campaign with objective "${objective}", suggest the best audience size percentage.
    Total customers: ${totalCustomers}.
    Min spent filter: ${minSpent || 'none'}.
    Min orders filter: ${minOrders || 'none'}.
    
    Respond in JSON format:
    {
      "recommendedPercentage": <number 0-100>,
      "reasoning": "<brief explanation>",
      "criteria": ["<criterion1>", "<criterion2>"],
      "expectedOutcome": "<prediction>"
    }`

    const response = await axios.post(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    })

    const responseText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}'

    // Extract JSON from response (may have markdown formatting)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    let parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : {}

    const recommendedSize = Math.ceil((parsed.recommendedPercentage || 50) * (totalCustomers / 100))

    res.json({
      recommendedSize: Math.max(1, recommendedSize),
      reasoning: parsed.reasoning || 'AI recommendation based on campaign objective',
      criteria: parsed.criteria || ['High engagement potential', 'Aligned with campaign goals'],
      expectedOutcome: parsed.expectedOutcome || 'Improved conversion rates and engagement'
    })
  } catch (err) {
    console.error('Gemini API error:', err.message)
    res.status(500).json({ message: 'Failed to generate suggestions' })
  }
}

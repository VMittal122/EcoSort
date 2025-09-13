// AI Service for waste classification using VLM endpoint
const VLM_ENDPOINT = 'https://vlm.futurixai.com/v1/chat/completions';

export class AIService {
  static async classifyWaste(imageFile, textDescription = null) {
    try {
      const messages = [
        {
          role: "system",
          content: `You are an expert waste classification AI. Analyze the provided image or description and classify the item into one of these categories:
          
          RECYCLABLE: Items that can be processed and turned into new products (plastic bottles, glass, paper, cardboard, metal cans, etc.)
          COMPOSTABLE: Organic materials that can decompose naturally (food scraps, leaves, coffee grounds, etc.)
          TRASH: Items that cannot be recycled or composted and must go to landfill (styrofoam, broken glass, diapers, etc.)
          
          Provide your response in this exact JSON format:
          {
            "category": "RECYCLABLE|COMPOSTABLE|TRASH",
            "confidence": 85,
            "reasoning": "Brief explanation of why this classification was chosen",
            "environmentalImpact": {
              "carbonFootprint": "X kg CO₂ saved/generated",
              "energySaved": "X% less energy than new production",
              "decompositionTime": "X years in landfill",
              "recyclingProcess": "How this item is typically recycled"
            },
            "disposalTips": [
              "Tip 1 for proper disposal",
              "Tip 2 for environmental impact",
              "Tip 3 for local guidelines"
            ]
          }`
        }
      ];

      if (imageFile) {
        // Convert image to base64
        const base64Image = await this.convertToBase64(imageFile);
        messages.push({
          role: "user",
          content: [
            {
              type: "text",
              text: "Please analyze this image and classify the waste item shown."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${imageFile.type};base64,${base64Image}`
              }
            }
          ]
        });
      } else if (textDescription) {
        messages.push({
          role: "user",
          content: `Please classify this waste item: "${textDescription}"`
        });
      }

      const response = await fetch(VLM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer your-api-key-here' // Replace with actual API key
        },
        body: JSON.stringify({
          model: "OpenGVLab/InternVL3-2B", // or whatever model the endpoint supports
          messages: messages,
          max_tokens: 16000,
          temperature: 0.6
        })
      });

      if (!response.ok) {
        throw new Error(`AI service error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Try to parse JSON response
      try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError);
      }

      // Fallback to mock response if parsing fails
      return this.getMockResponse(imageFile, textDescription);

    } catch (error) {
      console.error('AI classification error:', error);
      // Return mock response on error
      return this.getMockResponse(imageFile, textDescription);
    }
  }

  static async convertToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  }

  static getMockResponse(imageFile, textDescription) {
    const mockData = {
      recyclable: {
        category: "RECYCLABLE",
        confidence: 88,
        reasoning: "This item is made of recyclable materials and can be processed into new products",
        environmentalImpact: {
          carbonFootprint: "2.3 kg CO₂ saved per kg recycled",
          energySaved: "60% less energy than new production",
          decompositionTime: "Prevents 1 kg from landfill for 100+ years",
          recyclingProcess: "Sorted, cleaned, and processed into raw materials"
        },
        disposalTips: [
          "Rinse containers thoroughly before recycling",
          "Remove caps and labels if required by local guidelines",
          "Check with your local recycling center for specific material guidelines",
          "Avoid putting contaminated items in recycling"
        ]
      },
      compostable: {
        category: "COMPOSTABLE",
        confidence: 92,
        reasoning: "This is organic material that can decompose naturally and enrich soil",
        environmentalImpact: {
          carbonFootprint: "1.8 kg CO₂ saved per kg composted",
          energySaved: "Creates nutrient-rich soil amendment",
          decompositionTime: "2-5 years in compost vs 10-1000 years in landfill",
          recyclingProcess: "Decomposes naturally with proper moisture and air"
        },
        disposalTips: [
          "Add to home compost bin or municipal organics collection",
          "Balance with brown materials (leaves, paper) for optimal decomposition",
          "Chop large items into smaller pieces to accelerate composting",
          "Maintain proper moisture and turn regularly"
        ]
      },
      trash: {
        category: "TRASH",
        confidence: 85,
        reasoning: "This item cannot be recycled or composted and must go to landfill",
        environmentalImpact: {
          carbonFootprint: "0.9 kg CO₂ generated per kg in landfill",
          energySaved: "No energy savings - goes to landfill",
          decompositionTime: "10-1000 years in landfill",
          recyclingProcess: "Not recyclable - ends up in landfill"
        },
        disposalTips: [
          "Dispose in regular household waste collection",
          "Check if any components can be separated for recycling",
          "Look for manufacturer take-back programs for electronics",
          "Consider alternatives to reduce future waste generation"
        ]
      }
    };

    const input = textDescription || (imageFile ? imageFile.name : 'unknown');
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('bottle') || lowerInput.includes('can') || lowerInput.includes('paper') || lowerInput.includes('cardboard')) {
      return mockData.recyclable;
    } else if (lowerInput.includes('apple') || lowerInput.includes('banana') || lowerInput.includes('food') || lowerInput.includes('organic')) {
      return mockData.compostable;
    } else {
      return mockData.trash;
    }
  }
}

import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, '..', '.env')
});

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function generateDrill({ topic, difficulty, count }) {
    const model = ai.models;
    try {
        const response = await model.generateContent({
            model: "gemini-2.0-flash-001",
            contents: `Generate an interview drill based on the following requirements:
- Topic: ${topic}
- Difficulty level: ${difficulty}
- Number of questions: ${count}

Return a valid JSON object with this structure:
{
  "tags": ["tag1", "tag2"],  // 2-3 short tags related to the topic
  "questions": [
    {
      "id": "unique-string-id",
      "prompt": "question text",
      "keywords": ["keyword1", "keyword2", "keyword3"]  // 3-6 important keywords for evaluation
    }
  ]
}

Rules:
- Do NOT include any explanations or extra text outside of the JSON.
- All questions should be realistic interview questions for the given topic and difficulty.
- Each question must have at least 3 keywords.
- IDs must be unique and short (e.g., q1, q2, q3).
IMPORTANT: Return ONLY the JSON object, no additional text, explanations, or markdown formatting.
`,
        });

        const text = response.text;
        // console.log(text);

        let cleanText = text.trim();

        if (cleanText.startsWith('```json')) {
            cleanText = cleanText.replace(/```json\s*/, '').replace(/\s*```$/, '');
        } else if (cleanText.startsWith('```')) {
            cleanText = cleanText.replace(/```\s*/, '').replace(/\s*```$/, '');
        }

        const firstBrace = cleanText.indexOf('{');
        const lastBrace = cleanText.lastIndexOf('}');
        
        if (firstBrace !== -1 && lastBrace !== -1) {
            cleanText = cleanText.substring(firstBrace, lastBrace + 1);
        }
        
        // console.log("Cleaned text for parsing:", cleanText);

        let parsed;

        try {
            parsed = JSON.parse(cleanText);
            return parsed;
        } catch (error) {
            console.error("JSON Parse Error:", parseError);
            console.error("Failed to parse text:", cleanText);
            
            // Fallback: try to extract JSON using regex
            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                try {
                    return JSON.parse(jsonMatch[0]);
                } catch (fallbackError) {
                    console.error("Fallback parsing also failed:", fallbackError);
                    throw new Error("Failed to parse AI response as valid JSON");
                }
            }
            
            throw new Error("No valid JSON found in AI response");
        }
    } catch (error) {
        console.error("❌ Gemini API Error:", error);
        throw new Error("Failed to generate drill");
    }
}


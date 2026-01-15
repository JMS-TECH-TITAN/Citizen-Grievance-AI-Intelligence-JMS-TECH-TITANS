/**
 * Analyzes the grievance using an AI API.
 * Uses OpenAI Chat Completions API structure.
 * 
 * @param {string} text - The grievance text.
 * @param {string} apiKey - The OpenAI API key.
 * @returns {Promise<object>} - The structured analysis result.
 */
export async function analyzeGrievance(text, apiKey) {
    if (!apiKey) {
        throw new Error("API Key is missing.");
    }

    const endpoint = "https://api.openai.com/v1/chat/completions";

    const systemPrompt = `
You are an AI assistant for a Citizen Grievance Intelligence Platform.
Your task is to analyze grievance submissions and extract structured data.
You must output ONLY valid JSON with no additional text or markdown formatting.

Output format:
{
  "category": "string", // e.g., Water, Electricity, Roads, Healthcare, Sanitation, Law & Order
  "priority": "string", // Low, Medium, High
  "summary": "string"   // A concise, formal summary for government officials (max 20 words).
}

Rules:
- Category should be one of the standard municipal categories.
- Priority should be based on urgency and severity (e.g., danger to life = High).
- Summary must use neutral, ethical, and governance-appropriate language.
- If the input is nonsense or not a grievance, return category "Invalid" and valid JSON.
  `;

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: text }
                ],
                temperature: 0.3
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || "AI Analysis failed");
        }

        const data = await response.json();
        const content = data.choices[0].message.content;

        try {
            return JSON.parse(content);
        } catch (parseError) {
            console.error("Failed to parse AI response:", content);
            throw new Error("Invalid response format from AI");
        }

    } catch (error) {
        console.error("AI Service Error:", error);
        throw error;
    }
}

/**
 * MOCK Function for Demo Mode
 */
export async function mockAnalyzeGrievance(text) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const lowerText = text.toLowerCase();

    // Simple heuristic for demo purposes
    let category = "General";
    let priority = "Medium";
    let summary = "Citizen reported a general issue requiring attention from the municipal department.";

    if (lowerText.includes("water") || lowerText.includes("leak") || lowerText.includes("pipe")) {
        category = "Water Supply";
        priority = "High";
        summary = "Urgent water leakage reported; verify location and dispatch repair crew immediately.";
    } else if (lowerText.includes("road") || lowerText.includes("pothole") || lowerText.includes("street")) {
        category = "Roads & Maintenance";
        priority = "Medium";
        summary = "Hazardous road condition reported due to potholes; schedule inspection for road safety.";
    } else if (lowerText.includes("garbage") || lowerText.includes("trash") || lowerText.includes("dump")) {
        category = "Sanitation";
        priority = "High";
        summary = "Sanitation hazard due to uncollected garbage; immediate cleanup required to prevent health risks.";
    } else if (lowerText.includes("light") || lowerText.includes("dark") || lowerText.includes("electricity")) {
        category = "Electricity";
        priority = "Medium";
        summary = "Faulty street lighting reported; maintenance required to ensure public safety at night.";
    }

    return {
        category,
        priority,
        summary
    };
}

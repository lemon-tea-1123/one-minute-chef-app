import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client using your Vite environment variable
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

export async function getRecipeFromAi(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ");
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash", // Fast, highly capable free-tier model
            contents: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
            config: {
                systemInstruction: SYSTEM_PROMPT,
            },
        });

        
        return response.text;
    } catch (err) {
        console.log("there is an error ");
        console.error(err.message);
    }
}
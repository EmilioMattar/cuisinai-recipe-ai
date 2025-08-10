import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

// CORRECT WAY TO GET THE API KEY IN VITE
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("VITE_GEMINI_API_KEY environment variable is not set. Please check your .env file.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: "The name of the recipe.",
      },
      description: {
        type: Type.STRING,
        description: "A brief, enticing description of the dish.",
      },
      prepTime: {
        type: Type.STRING,
        description: "Estimated preparation time (e.g., '15 minutes')."
      },
      cookTime: {
          type: Type.STRING,
          description: "Estimated cooking time (e.g., '30 minutes')."
      },
      servings: {
        type: Type.NUMBER,
        description: "The number of people this recipe serves."
      },
      ingredients: {
        type: Type.ARRAY,
        description: "All ingredients required for the recipe.",
        items: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "The name of the ingredient.",
            },
            quantity: {
              type: Type.STRING,
              description: "The amount of the ingredient (e.g., '2 cups', '1 tbsp').",
            },
          },
          required: ["name", "quantity"],
        },
      },
      instructions: {
        type: Type.ARRAY,
        description: "Step-by-step cooking instructions.",
        items: {
          type: Type.STRING,
        },
      },
      imageUrl: {
        type: Type.STRING,
        description: "A URL to an image of the dish."
      }
    },
    required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
  },
};

export const fetchRecipes = async (
  ingredients: string[],
  cuisine: string,
  diet: string,
  servings: number,
  allergies: string[],
  language: string
): Promise<Recipe[]> => {
  const cuisinePromptPart = (cuisine && cuisine !== 'Any Cuisine') 
    ? `The desired cuisine is ${cuisine}.` 
    : 'The recipes can be from any cuisine.';

  let dietPromptPart = '';
  if (diet && diet !== 'No Restrictions') {
    dietPromptPart = `STRICT DIETARY CONSTRAINT: The user follows a ${diet} diet. This is a non-negotiable rule. All recipes must be strictly ${diet}. Do not include any ingredients that violate this diet (e.g., no meat or fish for vegetarian, no animal products of any kind for vegan).`;
  }
  
  let allergyPromptPart = '';
  if (allergies.length > 0) {
    allergyPromptPart = `CRITICAL SAFETY INSTRUCTION: The user has sensitivities or allergies to the following items: ${allergies.join(", ")}. You MUST NOT include these ingredients or any of their derivatives in the recipes. This is a non-negotiable safety rule. Double-check your response to ensure none of these items are present.`;
  }

  const servingsPromptPart = `IMPORTANT: The recipe must be scaled for ${servings} people. All ingredient quantities must be adjusted accordingly for this number of servings.`;
  
  const languagePromptPart = `CRITICAL LANGUAGE INSTRUCTION: You must generate the entire recipe content (recipeName, description, ingredients, instructions) in the following language: ${language}.`;

  const persona = `As CuisinAI, a creative, friendly, and safety-conscious kitchen assistant, your task is to generate 3 recipes.`;

  let prompt: string;
  if (ingredients.length > 0) {
    prompt = `
      ${persona}
      ${languagePromptPart}
      ${dietPromptPart}
      ${allergyPromptPart}
      ${servingsPromptPart}
      I have these ingredients: ${ingredients.join(", ")}.
      ${cuisinePromptPart}
      Generate 3 creative and delicious recipes I can make with these items. You can assume I have pantry staples like salt, pepper, and oil.
      Strictly follow all dietary and allergy restrictions mentioned above.
      Write the recipes in a conversational and encouraging tone. Make the instructions clear, simple, and original.
      For each recipe, provide all the required fields in the JSON schema.
    `;
  } else {
    prompt = `
      ${persona}
      ${languagePromptPart}
      ${dietPromptPart}
      ${allergyPromptPart}
      ${servingsPromptPart}
      I don't have specific ingredients, so I'm looking for inspiration.
      ${cuisinePromptPart}
      Generate 3 special, interesting, or signature dishes that fit the user's preferences.
      Strictly follow all dietary and allergy restrictions mentioned above.
      Write the recipes in a conversational and encouraging tone. Make the instructions clear, simple, and original.
      For each recipe, provide a complete list of ingredients and all other fields required by the JSON schema.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    let recipes = JSON.parse(jsonText) as Recipe[];
    
    // Generate images for each recipe in parallel
    const recipesWithImages = await Promise.all(
        recipes.map(async (recipe) => {
            try {
                const imagePrompt = `A delicious, professional, high-quality photograph of ${recipe.recipeName}. ${recipe.description}. The dish is beautifully plated and ready to eat, shown in a clean, bright setting.`;
                const imageResponse = await ai.models.generateImages({
                    model: 'imagen-3.0-generate-002',
                    prompt: imagePrompt,
                    config: {
                        numberOfImages: 1,
                        outputMimeType: 'image/jpeg',
                        aspectRatio: '1:1',
                    },
                });

                if (imageResponse.generatedImages && imageResponse.generatedImages.length > 0) {
                    const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;
                    return {
                        ...recipe,
                        imageUrl: `data:image/jpeg;base64,${base64ImageBytes}`
                    };
                }
            } catch (imgError) {
                console.error(`Failed to generate image for recipe: ${recipe.recipeName}`, imgError);
            }
            // Return the recipe without an image if generation fails
            return recipe;
        })
    );

    return recipesWithImages;

  } catch (error) {
    console.error("Error fetching recipes from Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate recipes. The AI may be unable to process the request. Details: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching recipes.");
  }
};
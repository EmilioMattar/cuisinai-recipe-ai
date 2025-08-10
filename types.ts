
export interface RecipeIngredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  servings: number;
  imageUrl?: string;
}
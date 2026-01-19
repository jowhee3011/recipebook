export interface Recipe {
  id: number;
  category: string;
  name: string;
  description?: string;
  imgUrl?: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes?: number;
  cookTimeMinutes?: number;
  servings?: number;
  tags?: string[];
  favourite?: boolean;
}
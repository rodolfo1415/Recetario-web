import { notFound } from "next/navigation";
import { recipes } from "@/app/api/recetas/data";
import { RecipeCardDesc } from "./recipeCardDesc";
import { getRecipeById } from "@/service/recipes-service";

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = await getRecipeById(Number(id));

  if (!recipe) notFound();

  return <RecipeCardDesc recipes={recipe} />;
}
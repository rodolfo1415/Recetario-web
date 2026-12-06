
import { getAllRecipes } from "@/service/recipes-service";
import { RecipeCard } from "./recipePresentCard";
import { Suspense } from "react";
import { SearchBar } from "./seachBar";



export default async function MoviesPage() {
  const recipes = await getAllRecipes();

  return (
     <main className="flex flex-col gap-8">
      <Suspense>
        <SearchBar />
      </Suspense>


    <section className="flex flex-col">
      <div className="grid lg:grid-cols-4 flex flex-wrap gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipes={recipe} />
        ))}
      </div>
    </section>
    </main>
  );
}
import { searchRecipe } from "@/service/recipes-service";
import { RecipeCard } from "../recipePresentCard";
import { SearchBar } from "../seachBar";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = await searchRecipe(q);

  return (
    <main className="flex flex-col gap-8">
      <SearchBar />

      <h1 className="text-2xl font-bold">
        Resultados para "{q}" ({results.length})
      </h1>

      {results.length === 0 ? (
        <p className="text-muted">No se encontraron recetas.</p>
      ) : (
        <div className="flex flex-wrap gap-4">
          {results.map((item) => (
            <RecipeCard key={item.id} recipes={item} />
          ))}
        </div>
      )}
    </main>
  );
}
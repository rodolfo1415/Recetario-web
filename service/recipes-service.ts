import { recipe } from "@/app/api/recetas/data";
//	mplementar las funciones para
//consumir los endpoints de api/products
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;


function getApiUrl(path: string): string {
	if (!API_BASE_URL){
		throw new Error("Falta ruta base de la API")
	}

	return `${API_BASE_URL.replace(/\/$/, "")}${path}`; 
}

export async function getAllRecipes(): Promise<recipe[]> {
    const response = await fetch(getApiUrl("/recetas"), {
        cache: "no-store",
        method: "GET",
    });

    if (!response.ok) {
        throw new Error(`Error al obtener recetas: ${response.status}`);
    }

    const data = await response.json();
    return (Array.isArray(data) ? data : data.recipes ?? data.recipe ?? []) as recipe[];
}

export async function getRecipeById(id: number): Promise<recipe | null> {
    const response = await fetch(getApiUrl(`/recetas/${id}`), {
        cache: "no-store",
        method: "GET",
    });

    if (!response.ok) {
        // si no existe la película, regresamos null
        if (response.status === 404) return null;
        throw new Error(`Error al obtener la rectea: ${response.status}`);
    }

    return (await response.json()) as recipe;
}

// Buscar por criterio
export async function searchRecipe(q: string): Promise<recipe[]> {
  const response = await fetch(getApiUrl(`/recetas/search?q=${encodeURIComponent(q)}`), {
    cache: "no-store",
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`Error al buscar la receta ${q}: ${response.status}`);
  }

  const data = await response.json();
  return (data.results ?? []) as recipe[];
}

// Crear una receta nueva
export async function saveRecipe(newRecipe: Omit<recipe, "id">): Promise<recipe> {
  const response = await fetch(getApiUrl("/recetas"), {
    method: "POST",
    body: JSON.stringify(newRecipe),
  });

  if (!response.ok) {
    throw new Error(`Error al crear la receta: ${response.status}`);
  }

  return (await response.json()) as recipe;
}
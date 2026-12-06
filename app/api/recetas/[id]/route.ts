import { findRecipeById } from "../dataSource";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}
// Endpoint para leer un producto por ID
export async function GET(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const RecipeId = Number(id);

  // Si no hay id o no es un número, la URL está mal
  if (!id || Number.isNaN(RecipeId)) {
    return Response.json(
      { error: true, message: "URL Incorrecta" },
      { status: 400 }
    );
  }
  
    const recipe = await findRecipeById(RecipeId);

    if (!recipe) {
      return Response.json(
        { error: true, message: "Producto no existe" },
        { status: 404 }
    );
  }
  return Response.json (
	recipe
  );
}
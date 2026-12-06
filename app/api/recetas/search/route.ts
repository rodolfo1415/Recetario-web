import { searchRecipe } from "../dataSource";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";

    const results = await searchRecipe(q);
    return Response.json({ total: results.length, results });
  } catch (error) {
    console.error("Error al buscar recetas:", error);
    return Response.json({ error: true, message: "Error del servidor" }, { status: 500 });
  }
}
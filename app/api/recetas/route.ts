import { recipes } from "./data";
import { getAllRecipes, saveRecipe } from "./dataSource";

export async function GET() {
  try {
    const recipe = await getAllRecipes();
    return Response.json({ recipes: recipe });
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return Response.json({ error: true, message: "Error del servidor" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, ingredients, description, cover, preparation, country, technique } = body;
    const time = Number(body.time);

    // Revisamos qué campos faltan
    const fields = { name, ingredients, description, cover, preparation, country, technique };

    const missing = Object.entries(fields)
      .filter(([, value]) => typeof value !== "string" || !value.trim())
      .map(([key]) => key);

    if (!(time > 0)) missing.push("time");

    if (missing.length > 0) {
      return Response.json(
        { error: true, message: `Faltan datos: ${missing.join(", ")}` },
        { status: 400 }
      );
    }

    const created = await saveRecipe({
      name, ingredients, description, cover, preparation, country, technique, time,
    });

    return Response.json(created, { status: 201 });
  } catch (error) {
    console.error("Error al crear la receta:", error);
    return Response.json({ error: true, message: "Error del servidor" }, { status: 500 });
  }
}
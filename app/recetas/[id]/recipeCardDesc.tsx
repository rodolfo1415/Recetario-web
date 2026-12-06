import { recipe } from "@/app/api/recetas/data";
import {Button, Card, CloseButton} from "@heroui/react";
import Link from "next/link";
 
interface Props {
    recipes: recipe; 
}

export function RecipeCardDesc({
     recipes }
     : Props) {

  return (
    <main>
        <Button>
           <Link href="/recetas">
                Volver
           </Link>
         </Button>
    <Card className="mx-auto my-6 w-full max-w-5xl p-6">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Lado izquierdo: imagen e información */}
        <div className="flex flex-col gap-4">
          <img
            src={recipes.cover}
            alt={recipes.name}
            className="h-90 w-90 rounded-2xl"
          />

          <Card.Header>
            <Card.Title className="text-2xl">{recipes.name}</Card.Title>
            <Card.Description>{recipes.description}</Card.Description>
          </Card.Header>

          <div className="flex flex-col gap-2 text-sm">
            <p>
              <span className="font-semibold">Tiempo estimado:</span> {recipes.time} min
            </p>
            <p>
              <span className="font-semibold">País de origen:</span> {recipes.country}
            </p>
            <p>
              <span className="font-semibold">Técnicas de cocina:</span> {recipes.technique}
            </p>
          </div>
        </div>

        {/* Lado derecho: ingredientes y preparación */}
        <Card.Content className="gap-6">
          <div>
            <h2 className="mb-2 text-lg font-semibold">Ingredientes</h2>
            <ul className="list-disc space-y-1 ps-5">
              {recipes.ingredients
                .split(/\.\s+|\.$/)
                .filter(Boolean)
                .map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold">Proceso de cocina</h2>
            <p className="whitespace-pre-line leading-7">{recipes.preparation}</p>
          </div>
        </Card.Content>
      </div>
    </Card>
    </main>
  );
}
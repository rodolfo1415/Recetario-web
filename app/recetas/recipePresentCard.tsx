
import { Card } from "@heroui/react";
import { recipe } from "../api/recetas/data";
import Link from "next/link";

interface Props {
    recipes: recipe; 
}

export function RecipeCard({
     recipes }
     : Props) {
    return (
        <Link href={`/recetas/${recipes.id}`} className="block w-fit">
        <Card className="group w-[300px] h-[300px] p-[10px] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl">
            <img
                src={recipes.cover}
                alt="Portada de la receta"
                className="pointer-events-none select-none w-[290px] h-[290px] object-cover rounded-2xl transition-all duration-300 group-hover:brightness-50"
            />
            <div className="absolute inset-0 flex items-end mb-10 justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-white text-xl font-bold">{recipes.name}</span>
            </div>
        </Card>
        </Link>
    );
}
import { recipe } from "@/app/api/recetas/data";
import { RecipeForm } from "../components/recipesForm";



export default function newRecipesPage() {


    const recipes: recipe = {
        id: 0,
        name: "",
        ingredients: "",
        description: "",
        cover: "",
        preparation: "",
        country: "",
        time: 0,
        technique: ""
    }

    return(
        <RecipeForm
          recipes={recipes}
         />
    );
}
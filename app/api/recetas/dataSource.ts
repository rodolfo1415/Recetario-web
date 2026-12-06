"use server"
// En este archivo implementaremos la conexión con supabase

import { createClient } from "@/utils/supabase/server";
import { recipe } from "./data";
import { cookies } from "next/headers";

export async function getAllRecipes(): Promise<recipe[]> {
    //Crear el cliente de supabase
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);

    const { data, error } = await supabase
    .from("Recipes")
    .select("*");

    return data as recipe[];
}

export async function findRecipeById(id: number): Promise<recipe | null> {
    const cookieStore = await cookies();
    const supabase = await createClient(cookieStore);

    const { data, error } = await supabase
        .from("Recipes")
        .select("*")
        .eq("id", id)
        .single();

    return data as recipe | null;
}

export async function searchRecipe(q: string): Promise<recipe[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  // Quita caracteres que rompen el filtro .or()
  const term = q.replace(/[,()"\\]/g, "").trim();

  const { data, error } = await supabase
    .from("Recipes")
    .select("*")
    .or(`name.ilike.%${term}%,ingredients.ilike.%${term}%,country.ilike.%${term}%,technique.ilike.%${term}%`);

  if (error) throw new Error(error.message);

  return (data ?? []) as recipe[];
}

export async function saveRecipe(newRecipe: Omit<recipe, "id">): Promise<recipe> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("Recipes")
    .insert(newRecipe)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return data as recipe;
}
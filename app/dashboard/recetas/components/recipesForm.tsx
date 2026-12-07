"use client"

import { recipe } from "@/app/api/recetas/data";
import { saveRecipe } from "@/service/recipes-service";
import {Button, FieldError, Form, Input, Label, ListBox, TextArea, TextField, ComboBox} from "@heroui/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {SyntheticEvent} from "react";
import { country } from "@/app/api/recetas/country";

interface Props {
       recipes: recipe; 
   }

export function RecipeForm ({ recipes } : Props) {
  //Se crea la constante router la cual usa a useRouter para configurar la navegación
  const router = useRouter(); 

    
function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = new FormData(e.currentTarget);

  const data = {
    name: String(form.get("name") ?? ""),
    ingredients: String(form.get("ingredients") ?? ""),
    description: String(form.get("description") ?? ""),
    cover: String(form.get("cover") ?? ""),
    preparation: String(form.get("preparation") ?? ""),
    country: String(form.get("country") ?? ""),
    technique: String(form.get("technique") ?? ""),
    time: Number(form.get("time")),
  };

  console.log("Enviando:", data);

  saveRecipe(data)
    .then(() => {
      alert("Receta guardada");
      router.push("/dashboard/recetas");
      router.refresh();
    })
    .catch((error) => {
      console.log(error);
      alert(`Error al guardar la receta: ${error.message}`);
    });
}

        return (
    <Form 
      className="flex w-96 flex-col gap-4"
      onSubmit={handleSubmit}>

      <TextField
      isRequired
        name="name"
        type="text"
        validate={(value) => {
            if (value.length < 1){
                return "Ingresa el nombre de la receta"
            }
            return null;
        }}
      >
        <Label>Nombre</Label>
        <Input placeholder="Nombre" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="ingredients"
        validate={(value) => {
            if (value.trim().length < 1) {
                return "Ingresa los ingredientes de la receta";
            }
            return null;
         }}
        >
          <Label>Ingredientes</Label>
          <TextArea
            placeholder="Escribe un ingrediente por línea con un . al final"
            rows={5}
          />
        <FieldError />
      </TextField>

      <TextField
      isRequired
        name="description"
        type="text"
        validate={(value) => {
            if (value.length < 1){
                return "Ingresa la descripción de la receta"
            }
            return null;
        }}
      >
        <Label>Descripción</Label>
        <Input placeholder="Descripción" />
        <FieldError />
      </TextField>

      <TextField
      isRequired
        name="cover"
        type="text"
        validate={(value) => {
            if (value.length < 1){
                return "Ingresa la URL de la imágen de la receta"
            }
            return null;
        }}
      >
        <Label>Imágen</Label>
        <Input placeholder="Coloca la URL de la imágen" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="preparation"
        validate={(value) => {
            if (value.trim().length < 1) {
                return "Ingresa la preparación de la receta";
            }
            return null;
         }}
        >
          <Label>Preparación</Label>
          <TextArea
            placeholder="Escribe los pasos para preparar la receta"
            rows={5}
          />
        <FieldError />
      </TextField>

      <ComboBox
        isRequired
        name="country"
        formValue="text"
        validate={(value) =>
          value.selectedKey ? null : "Selecciona el país de origen de la receta"
        }
      >
        <Label>País</Label>
        <ComboBox.InputGroup>
          <Input placeholder="Busca el país de origen de la receta" />
          <ComboBox.Trigger />
        </ComboBox.InputGroup>
        <ComboBox.Popover>
          <ListBox>
            {country.map((country) => (
              <ListBox.Item key={country} id={country} textValue={country}>
                {country}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </ComboBox.Popover>
        <FieldError />
      </ComboBox>

      <TextField
      isRequired
        name="time"
        type="number"
        validate={(value) => {
            if (value.length < 1){
                return "Ingresa el tiempo estimado de preparación de la receta en minutos"
            }
            return null;
        }}
      >
        <Label>Tiempo de preparación</Label>
        <Input placeholder="Ingresa el tiempo estimado en minutos" />
        <FieldError />
      </TextField>

      <TextField
      isRequired
        name="technique"
        type="text"
        validate={(value) => {
            if (value.length < 1){
                return "Ingresa la tecnica de cocina de la receta"
            }
            return null;
        }}
      >
        <Label>Tecnica de cocina</Label>
        <Input placeholder="Ingresa la tecnica de cocina (Hervir, Freir, ...)" />
        <FieldError />
      </TextField>

      <div className="flex gap-2">
        <Button type="submit">
          Guardar
        </Button>
        <Button variant="danger">
          <Link href="/dashboard/products">
          Cancelar
          </Link>
        </Button>
      </div>
    </Form>
    )
}
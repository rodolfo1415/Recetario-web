

import { getAllRecipes } from '@/service/recipes-service';
import { Button, Table } from '@heroui/react';
import { Link } from '@heroui/react';

export default async function MoviesPage() {
	
const recipesData = await getAllRecipes();

    
    return (
        <main>
            <h2>Recetas</h2>
                    
            <Button>
              <Link href="/dashboard/recetas/new">
                Agregar una Receta
              </Link>
            </Button>

    <Table variant="secondary">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column>Imagen</Table.Column>
            <Table.Column isRowHeader>Nombre</Table.Column>
            <Table.Column>Descripción</Table.Column>
            <Table.Column>Ingredientes</Table.Column>
            <Table.Column>Preparación</Table.Column>
            <Table.Column>Tiempo estimado</Table.Column>
          </Table.Header>
          <Table.Body>
            {recipesData.map((recipes) => (
                <Table.Row key={recipes.id}>
                    <Table.Cell>
                        <img 
                        src={recipes.cover}
                        alt={recipes.name}
                        width={100}
                        height={100}
                        className="rounded-xl"
                        />
                    </Table.Cell>
                    <Table.Cell>{recipes.name}</Table.Cell>
                    <Table.Cell>{recipes.description}</Table.Cell>
                    <Table.Cell>{recipes.ingredients}</Table.Cell>
                    <Table.Cell>{recipes.preparation}</Table.Cell>
                    <Table.Cell>{recipes.time}</Table.Cell>
                </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
		</main>
    )
}
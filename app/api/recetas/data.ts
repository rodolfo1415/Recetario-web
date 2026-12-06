export interface recipe{
    id: number,
    name: string,
    ingredients: string,
    description: string,
    cover: string,
    preparation: string,
    country: string,
    time: number,
    technique: string
}

export const recipes: recipe[] = [];

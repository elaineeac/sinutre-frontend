import { api } from '@/lib/api';
import { Food } from '@/types/food';

export type FoodInput = Omit<Food, 'id'>;

export async function getFoods() {
  const response = await api.get<Food[]>('/foods/all');
  return response.data;
}

export async function createFood(food: FoodInput) {
  const response = await api.post<Food>('/foods', food);
  return response.data;
}

export async function updateFood(id: number, food: FoodInput) {
  const response = await api.put<Food>(`/foods/${id}`, food);
  return response.data;
}

export async function deleteFood(id: number) {
  await api.delete(`/foods/${id}`);
}

export async function searchFoods(search: string) {
  const response = await api.get('/foods', {
    params: { search },
  });

  return response.data;
}

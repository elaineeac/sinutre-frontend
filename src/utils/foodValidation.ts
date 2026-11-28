// Mesmas regras do backend: campo obrigatório + tipo/intervalo coerente.
export interface FoodFormValues {
  name: string;
  caloriesPer100g: string;
  carbsPer100g: string;
  proteinPer100g: string;
  fatPer100g: string;
}

export type FoodFormErrors = Partial<Record<keyof FoodFormValues, string>>;

function checkNumber(
  value: string,
  label: string,
  max: number,
): string | undefined {
  if (value.trim() === '') return `${label} é obrigatório.`;
  const n = Number(value);
  if (!Number.isFinite(n)) return `${label} deve ser um número.`;
  if (n < 0) return `${label} não pode ser negativo.`;
  if (n > max) return `${label} deve ser no máximo ${max}.`;
  return undefined;
}

export function validateFood(values: FoodFormValues): FoodFormErrors {
  const errors: FoodFormErrors = {};

  if (values.name.trim() === '') errors.name = 'Nome é obrigatório.';
  else if (values.name.trim().length > 120)
    errors.name = 'Nome deve ter no máximo 120 caracteres.';

  errors.caloriesPer100g = checkNumber(values.caloriesPer100g, 'Calorias', 1000);
  errors.carbsPer100g = checkNumber(values.carbsPer100g, 'Carboidratos', 100);
  errors.proteinPer100g = checkNumber(values.proteinPer100g, 'Proteínas', 100);
  errors.fatPer100g = checkNumber(values.fatPer100g, 'Gorduras', 100);

  (Object.keys(errors) as (keyof FoodFormValues)[]).forEach((k) => {
    if (!errors[k]) delete errors[k];
  });

  return errors;
}

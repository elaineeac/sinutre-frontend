import { useEffect, useRef, useState } from 'react';
import { createFood, updateFood } from '@/services/foodService';
import { apiErrorMessage } from '@/services/profileService';
import {
  validateFood,
  type FoodFormErrors,
  type FoodFormValues,
} from '@/utils/foodValidation';
import type { Food } from '@/types/food';

interface FoodFormModalProps {
  open: boolean;
  // Se informado, o modal altera esse alimento; senão, cadastra um novo.
  food: Food | null;
  onClose: () => void;
  onSaved: () => Promise<void> | void;
}

const EMPTY: FoodFormValues = {
  name: '',
  caloriesPer100g: '',
  carbsPer100g: '',
  proteinPer100g: '',
  fatPer100g: '',
};

const FIELDS: {
  key: keyof FoodFormValues;
  label: string;
  type: 'text' | 'number';
}[] = [
  { key: 'name', label: 'Nome', type: 'text' },
  { key: 'caloriesPer100g', label: 'Calorias por 100g (kcal)', type: 'number' },
  { key: 'carbsPer100g', label: 'Carboidratos por 100g (g)', type: 'number' },
  { key: 'proteinPer100g', label: 'Proteínas por 100g (g)', type: 'number' },
  { key: 'fatPer100g', label: 'Gorduras por 100g (g)', type: 'number' },
];

export function FoodFormModal({
  open,
  food,
  onClose,
  onSaved,
}: FoodFormModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState<FoodFormValues>(EMPTY);
  const [errors, setErrors] = useState<FoodFormErrors>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  // Abre/fecha o <dialog> e carrega os dados do alimento em edição.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setValues(
        food
          ? {
              name: food.name,
              caloriesPer100g: String(food.caloriesPer100g),
              carbsPer100g: String(food.carbsPer100g),
              proteinPer100g: String(food.proteinPer100g),
              fatPer100g: String(food.fatPer100g),
            }
          : EMPTY,
      );
      setErrors({});
      setServerError('');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, food]);

  async function handleSave() {
    const found = validateFood(values);
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length > 0) return;

    const payload = {
      name: values.name.trim(),
      caloriesPer100g: Number(values.caloriesPer100g),
      carbsPer100g: Number(values.carbsPer100g),
      proteinPer100g: Number(values.proteinPer100g),
      fatPer100g: Number(values.fatPer100g),
    };

    try {
      setLoading(true);
      if (food) await updateFood(food.id, payload);
      else await createFood(payload);
      await onSaved();
      onClose();
    } catch (err) {
      setServerError(apiErrorMessage(err, 'Não foi possível salvar o alimento.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog ref={dialogRef} className="modal" onClose={onClose}>
      <div className="modal-box">
        <h3 className="font-bold text-lg">
          {food ? 'Alterar alimento' : 'Novo alimento'}
        </h3>

        <div className="space-y-3 mt-4">
          {FIELDS.map(({ key, label, type }) => (
            <div key={key}>
              <label className="label" htmlFor={`food-${key}`}>
                <span className="label-text">{label}</span>
              </label>
              <input
                id={`food-${key}`}
                type={type}
                min={type === 'number' ? 0 : undefined}
                step={type === 'number' ? 'any' : undefined}
                className={`input input-bordered w-full ${
                  errors[key] ? 'input-error' : ''
                }`}
                value={values[key]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [key]: e.target.value }))
                }
              />
              {errors[key] && (
                <p className="text-error text-sm mt-1">{errors[key]}</p>
              )}
            </div>
          ))}
        </div>

        {serverError && (
          <div role="alert" className="alert alert-error mt-4">
            <span>{serverError}</span>
          </div>
        )}

        <div className="modal-action">
          <button className="btn" onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            disabled={loading}
            onClick={handleSave}
          >
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
        </div>
      </div>
    </dialog>
  );
}

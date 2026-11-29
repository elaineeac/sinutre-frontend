import { useState, useMemo, useEffect } from 'react';
import type { FoodItem, MealCategory, MealState } from '@/types/meal';
import { MealItemForm } from './MealItemForm';
import { MealItemsTable } from './MealItemsTable';
import { MealMacrosSummary } from './MealMacrosSummary';
import { MealMetadataForm } from './MealMetadataForm';
import { createMeal } from '@/services/mealService';
import { apiErrorMessage } from '@/services/profileService';

interface AddMealModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  typeMeal: MealCategory | null;
  onMealCreated: () => Promise<void>;
}

// Data/hora atual no formato do <input type="datetime-local"> (horário local).
function nowLocalInput(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function emptyMeal(type: string): MealState {
  return { description: '', type, eatTime: nowLocalInput() };
}

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  onMealCreated,
}: AddMealModalProps) {
  // Todos os hooks ficam antes de qualquer retorno antecipado.
  const [meal, setMeal] = useState<MealState>(() =>
    emptyMeal(typeMeal ?? 'breakfast'),
  );
  const [items, setItems] = useState<FoodItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Cada vez que o modal abre, começa uma refeição nova da categoria escolhida.
  useEffect(() => {
    if (typeMeal) {
      setMeal(emptyMeal(typeMeal));
      setItems([]);
      setError('');
    }
  }, [typeMeal]);

  const macros = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.carbs += item.carbs;
          acc.proteins += item.protein;
          acc.fats += item.fat;
          acc.calories += item.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
          caloriesGoal: 0,
        },
      ),
    [items],
  );

  if (!typeMeal) {
    return <></>;
  }

  function handleAddItem(item: FoodItem) {
    setItems((current) => [...current, item]);
  }

  function handleRemoveItem(item: FoodItem) {
    setItems((current) => current.filter((x) => x.id !== item.id));
  }

  async function handleSaveMeal() {
    setError('');

    if (items.length === 0) {
      setError('Adicione pelo menos um alimento à refeição.');
      return;
    }

    const when = new Date(meal.eatTime);
    if (!meal.eatTime || Number.isNaN(when.getTime())) {
      setError('Informe a data e o horário da refeição.');
      return;
    }

    try {
      setSaving(true);

      await createMeal({
        type: meal.type,
        description: meal.description,
        // ISO com fuso: o servidor guarda o instante correto.
        eatTime: when.toISOString(),
        items: items.map((item) => ({
          foodId: item.foodId,
          grams: item.grams,
        })),
      });

      await onMealCreated();
      onClose();
    } catch (err) {
      setError(apiErrorMessage(err, 'Não foi possível salvar a refeição.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog">
      <div className="modal-box max-w-6xl">
        <h2 className="text-3xl font-semibold mb-6">Adicionar Refeição</h2>

        <MealMacrosSummary macros={macros} />
        <MealMetadataForm meal={meal} setMeal={setMeal} />

        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-4">Itens da Refeição</h3>
          <MealItemForm onAdd={handleAddItem} />
        </div>

        <MealItemsTable items={items} onRemove={handleRemoveItem} />

        {error && (
          <div role="alert" className="alert alert-error mt-4">
            <span>{error}</span>
          </div>
        )}

        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveMeal}
            disabled={saving}
          >
            {saving ? 'Salvando...' : 'Salvar refeição'}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { PencilSimple, Plus, Trash } from '@phosphor-icons/react';

import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { FoodFormModal } from '@/components/modal/FoodFormModal';

import { deleteFood, getFoods } from '@/services/foodService';
import { apiErrorMessage } from '@/services/profileService';
import type { Food } from '@/types/food';

export function DietFoodPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Food | null>(null);
  const [toDelete, setToDelete] = useState<Food | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  async function loadFoods() {
    try {
      const data = await getFoods();
      setFoods(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFoods();
  }, []);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(food: Food) {
    setEditing(food);
    setFormOpen(true);
  }

  async function confirmDelete() {
    if (!toDelete) return;
    try {
      setDeleting(true);
      await deleteFood(toDelete.id);
      setToDelete(null);
      setError('');
      await loadFoods();
    } catch (err) {
      setToDelete(null);
      setError(apiErrorMessage(err, 'Não foi possível excluir o alimento.'));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader title="Dieta" subtitle="Gerencie seus alimentos" />

      {error && (
        <div role="alert" className="alert alert-error mt-4">
          <span>{error}</span>
          <button className="btn btn-sm btn-ghost" onClick={() => setError('')}>
            Fechar
          </button>
        </div>
      )}

      {loading ? (
        <p>Carregando...</p>
      ) : foods.length === 0 ? (
        <p className="mt-6 text-base-content/70">
          Nenhum alimento cadastrado ainda. Use o botão + para adicionar.
        </p>
      ) : (
        <div className="grid gap-4 mt-6">
          {foods.map((food) => (
            <div key={food.id} className="card bg-base-100 shadow-sm">
              <div className="card-body">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="card-title">{food.name}</h2>

                  <div className="flex gap-1">
                    <button
                      className="btn btn-ghost btn-sm btn-square"
                      aria-label={`Alterar ${food.name}`}
                      onClick={() => openEdit(food)}
                    >
                      <PencilSimple size={20} />
                    </button>
                    <button
                      className="btn btn-ghost btn-sm btn-square text-error"
                      aria-label={`Excluir ${food.name}`}
                      onClick={() => setToDelete(food)}
                    >
                      <Trash size={20} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <span>🔥 {food.caloriesPer100g} kcal</span>
                  <span>🍞 {food.carbsPer100g} g</span>
                  <span>🍗 {food.proteinPer100g} g</span>
                  <span>🥑 {food.fatPer100g} g</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="btn btn-primary btn-circle btn-lg fixed bottom-6 right-6 shadow-lg z-50"
        aria-label="Novo alimento"
        onClick={openCreate}
      >
        <Plus size={24} weight="bold" />
      </button>

      <FoodFormModal
        open={formOpen}
        food={editing}
        onClose={() => setFormOpen(false)}
        onSaved={loadFoods}
      />

      {toDelete && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Excluir alimento</h3>
            <p className="py-4">
              Tem certeza que deseja excluir <strong>{toDelete.name}</strong>?
              Esta ação não pode ser desfeita.
            </p>
            <div className="modal-action">
              <button
                className="btn"
                disabled={deleting}
                onClick={() => setToDelete(null)}
              >
                Cancelar
              </button>
              <button
                className="btn btn-error"
                disabled={deleting}
                onClick={confirmDelete}
              >
                {deleting ? 'Excluindo...' : 'Excluir'}
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}

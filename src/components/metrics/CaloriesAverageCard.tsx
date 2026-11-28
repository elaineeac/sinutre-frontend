import { Link } from 'react-router-dom';
import type { Metrics } from '@/types/profile';

function weekday(date: string) {
  // date vem como AAAA-MM-DD; usa meio-dia para evitar virar o dia por fuso.
  return new Date(`${date}T12:00:00`)
    .toLocaleDateString('pt-BR', { weekday: 'short' })
    .replace('.', '');
}

export function CaloriesAverageCard({
  calories,
}: {
  calories: Metrics['calories'];
}) {
  const { average, goal, percentOfGoal, daily } = calories;
  const over = goal !== null && average > goal;
  const max = Math.max(goal ?? 0, ...daily.map((d) => d.calories), 1);

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">Média calórica — últimos 7 dias</h2>

        <div className="flex items-end gap-2">
          <span className="text-5xl font-bold">
            {average.toLocaleString('pt-BR')}
          </span>
          <span className="text-base-content/60 mb-1">kcal/dia</span>
        </div>

        {goal === null ? (
          <p className="text-base-content/70">
            Defina sua meta calórica em{' '}
            <Link to="/settings" className="link link-primary">
              Configurações
            </Link>{' '}
            para comparar com a média.
          </p>
        ) : (
          <>
            <p className={over ? 'text-error font-medium' : 'text-success font-medium'}>
              {over
                ? `Acima da meta (${goal.toLocaleString('pt-BR')} kcal) em ${(average - goal).toLocaleString('pt-BR')} kcal por dia.`
                : `Dentro da meta (${goal.toLocaleString('pt-BR')} kcal): ${percentOfGoal}% da meta.`}
            </p>
            <progress
              className={`progress w-full ${over ? 'progress-error' : 'progress-success'}`}
              value={Math.min(percentOfGoal ?? 0, 100)}
              max={100}
            />
          </>
        )}

        <div className="mt-4 flex items-end gap-2 h-32" aria-label="Calorias por dia">
          {daily.map((d) => {
            const overDay = goal !== null && d.calories > goal;
            return (
              <div key={d.date} className="flex flex-col items-center grow gap-1">
                <span className="text-xs text-base-content/60">{d.calories}</span>
                <div
                  className={`w-full rounded-t ${overDay ? 'bg-error' : 'bg-primary'}`}
                  style={{ height: `${Math.max((d.calories / max) * 80, 2)}px` }}
                />
                <span className="text-xs capitalize">{weekday(d.date)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

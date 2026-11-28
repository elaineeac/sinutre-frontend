import { Link } from 'react-router-dom';
import type { Metrics } from '@/types/profile';

const RANGES: { key: string; label: string; range: string; badge: string }[] = [
  { key: 'under', label: 'Abaixo do peso', range: '< 18,5', badge: 'badge-info' },
  { key: 'normal', label: 'Peso normal', range: '18,5 – 24,9', badge: 'badge-success' },
  { key: 'over', label: 'Sobrepeso', range: '25 – 29,9', badge: 'badge-warning' },
  { key: 'obese1', label: 'Obesidade grau I', range: '30 – 34,9', badge: 'badge-error' },
  { key: 'obese2', label: 'Obesidade grau II', range: '35 – 39,9', badge: 'badge-error' },
  { key: 'obese3', label: 'Obesidade grau III', range: '≥ 40', badge: 'badge-error' },
];

export function BmiCard({ bmi }: { bmi: Metrics['bmi'] }) {
  const current = RANGES.find((r) => r.key === bmi?.category);

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body">
        <h2 className="card-title">IMC</h2>

        {!bmi ? (
          <p className="text-base-content/70">
            Cadastre sua altura e seu peso em{' '}
            <Link to="/settings" className="link link-primary">
              Configurações
            </Link>{' '}
            para calcular o IMC.
          </p>
        ) : (
          <>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-bold">
                {bmi.value.toLocaleString('pt-BR')}
              </span>
              <span className={`badge badge-lg ${current?.badge ?? ''}`}>
                {bmi.label}
              </span>
            </div>

            <ul className="mt-4 space-y-1 text-sm">
              {RANGES.map((r) => (
                <li
                  key={r.key}
                  className={`flex justify-between rounded px-2 py-1 ${
                    r.key === bmi.category
                      ? 'bg-base-200 font-semibold'
                      : 'text-base-content/60'
                  }`}
                >
                  <span>{r.label}</span>
                  <span>{r.range}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

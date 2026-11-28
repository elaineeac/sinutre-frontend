import { useEffect, useState } from 'react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { BmiCard } from '@/components/metrics/BmiCard';
import { CaloriesAverageCard } from '@/components/metrics/CaloriesAverageCard';
import { getMetrics } from '@/services/profileService';
import type { Metrics } from '@/types/profile';

export function MetricsPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getMetrics()
      .then(setMetrics)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader title="Métricas" subtitle="Acompanhe seu IMC e sua média calórica" />

      {loading && <p className="mt-6">Carregando...</p>}

      {error && (
        <div role="alert" className="alert alert-error mt-6">
          <span>Não foi possível carregar as métricas.</span>
        </div>
      )}

      {metrics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 items-start">
          <BmiCard bmi={metrics.bmi} />
          <CaloriesAverageCard calories={metrics.calories} />
        </div>
      )}
    </div>
  );
}

import type { MacroSummary } from '@/types/meal';
import { MacroStat } from './MacroStat';

interface MacroStatsBarProps {
  summary: MacroSummary;
}

export function MacroStatsBar({ summary }: MacroStatsBarProps) {
  return (
    <section className="stats stats-vertical lg:stats-horizontal shadow-sm w-full bg-base-100">
      <MacroStat label="Carboidratos" value={Math.round(summary.carbs)} unit="g" />
      <MacroStat label="Proteínas" value={Math.round(summary.proteins)} unit="g" />
      <MacroStat label="Gordura" value={Math.round(summary.fats)} unit="g" />
      <MacroStat
        label="Calorias / Meta Diária"
        value={Math.round(summary.calories)}
        unit="kcal"
        variant={
          summary.caloriesGoal === null
            ? 'default'
            : summary.calories <= summary.caloriesGoal
              ? 'highlight'
              : 'danger'
        }
        goal={summary.caloriesGoal ?? undefined}
        hint={
          summary.caloriesGoal !== null && summary.calories > summary.caloriesGoal
            ? 'Meta ultrapassada!'
            : 'kcal'
        }
      />
    </section>
  );
}

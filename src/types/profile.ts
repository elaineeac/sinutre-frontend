export interface Profile {
  targetCalories: number | null;
  height: number | null;
  weight: number | null;
  completed: boolean;
}

export interface ProfileInput {
  targetCalories: number;
  height: number;
  weight: number;
}

export interface Metrics {
  bmi: {
    value: number;
    category: 'under' | 'normal' | 'over' | 'obese1' | 'obese2' | 'obese3';
    label: string;
  } | null;
  calories: {
    average: number;
    goal: number | null;
    percentOfGoal: number | null;
    daily: { date: string; calories: number }[];
  };
}

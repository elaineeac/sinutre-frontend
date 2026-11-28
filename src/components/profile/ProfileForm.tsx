import { useEffect, useState } from 'react';
import {
  apiErrorMessage,
  getProfile,
  saveProfile,
} from '@/services/profileService';

interface Values {
  targetCalories: string;
  height: string;
  weight: string;
}

type Errors = Partial<Record<keyof Values, string>>;

function checkNumber(
  raw: string,
  label: string,
  min: number,
  max: number,
  integer = false,
): string | undefined {
  if (raw.trim() === '') return `${label} é obrigatório.`;
  const n = Number(raw);
  if (!Number.isFinite(n)) return `${label} deve ser um número.`;
  if (integer && !Number.isInteger(n))
    return `${label} deve ser um número inteiro.`;
  if (n < min || n > max) return `${label} deve estar entre ${min} e ${max}.`;
  return undefined;
}

function validate(v: Values): Errors {
  const errors: Errors = {
    targetCalories: checkNumber(v.targetCalories, 'Meta calórica', 500, 10000, true),
    height: checkNumber(v.height, 'Altura', 50, 260),
    weight: checkNumber(v.weight, 'Peso', 10, 500),
  };
  (Object.keys(errors) as (keyof Values)[]).forEach((k) => {
    if (!errors[k]) delete errors[k];
  });
  return errors;
}

const FIELDS: { key: keyof Values; label: string; unit: string; step: string }[] = [
  { key: 'targetCalories', label: 'Meta calórica diária', unit: 'kcal', step: '1' },
  { key: 'height', label: 'Altura', unit: 'cm', step: 'any' },
  { key: 'weight', label: 'Peso', unit: 'kg', step: 'any' },
];

export function ProfileForm() {
  const [values, setValues] = useState<Values>({
    targetCalories: '',
    height: '',
    weight: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    getProfile()
      .then((p) => {
        setCompleted(p.completed);
        setValues({
          targetCalories: p.targetCalories != null ? String(p.targetCalories) : '',
          height: p.height != null ? String(p.height) : '',
          weight: p.weight != null ? String(p.weight) : '',
        });
      })
      .catch(() =>
        setMessage({ type: 'error', text: 'Não foi possível carregar seu perfil.' }),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setSaving(true);
      const saved = await saveProfile({
        targetCalories: Number(values.targetCalories),
        height: Number(values.height),
        weight: Number(values.weight),
      });
      setCompleted(saved.completed);
      setMessage({ type: 'success', text: 'Dados salvos com sucesso!' });
    } catch (err) {
      setMessage({
        type: 'error',
        text: apiErrorMessage(err, 'Não foi possível salvar os dados.'),
      });
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Carregando...</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {FIELDS.map(({ key, label, unit, step }) => (
        <div key={key}>
          <label className="label" htmlFor={`profile-${key}`}>
            <span className="label-text">{label}</span>
          </label>
          <label
            className={`input input-bordered flex items-center gap-2 w-full ${
              errors[key] ? 'input-error' : ''
            }`}
          >
            <input
              id={`profile-${key}`}
              type="number"
              min={0}
              step={step}
              className="grow"
              value={values[key]}
              onChange={(e) =>
                setValues((v) => ({ ...v, [key]: e.target.value }))
              }
            />
            <span className="text-base-content/60">{unit}</span>
          </label>
          {errors[key] && (
            <p className="text-error text-sm mt-1">{errors[key]}</p>
          )}
        </div>
      ))}

      {message && (
        <div
          role="alert"
          className={`alert ${
            message.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
        >
          <span>{message.text}</span>
        </div>
      )}

      <button type="submit" className="btn btn-primary" disabled={saving}>
        {saving ? 'Salvando...' : completed ? 'Alterar dados' : 'Cadastrar dados'}
      </button>
    </form>
  );
}

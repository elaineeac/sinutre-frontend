import { Check } from '@phosphor-icons/react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { THEMES, useTheme } from '@/hooks/useTheme';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Configurações"
        subtitle="Seus dados e a aparência do SiNutre"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6 items-start">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Dados complementares</h2>
            <p className="text-sm text-base-content/70 mb-2">
              Usados para calcular sua meta diária e o seu IMC.
            </p>
            <ProfileForm />
          </div>
        </section>

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Aparência</h2>
            <p className="text-sm text-base-content/70 mb-2">
              Escolha as cores da interface. A escolha fica salva neste navegador.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    aria-pressed={active}
                    className={`btn justify-start gap-3 h-14 ${
                      active ? 'btn-primary' : 'btn-outline'
                    }`}
                  >
                    <span
                      className="inline-block size-6 rounded-full border border-base-300"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span className="grow text-left">{t.label}</span>
                    {active && <Check size={18} weight="bold" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

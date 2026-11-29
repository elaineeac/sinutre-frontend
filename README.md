# Sinutre — Projeto Final

**Frontend (Vercel):** https://sinutre-frontend-psi-two.vercel.app
**Backend (Railway):** https://sinutre-backend-production-7fe1c2b2.up.railway.app
**Repositório do frontend:** https://github.com/elaineeac/sinutre-frontend
**Repositório do backend:** https://github.com/elaineeac/sinutre-backend

Evolução do MVP Sinutre (React + Vite + Tailwind/daisyUI no frontend; Express + Prisma + PostgreSQL no backend).

## Funcionalidades desenvolvidas

### Alimentos
- [01] **Alterar alimento** — botão de lápis em cada alimento abre o formulário preenchido (`PUT /foods/:id`).
- [02] **Excluir alimento** — botão de lixeira com confirmação (`DELETE /foods/:id`). Alimentos já usados em refeições não podem ser excluídos (o backend responde 409 com mensagem explicativa).
- [03] **Validação de dados** — no cadastro e na alteração, campos obrigatórios, tipo numérico e intervalos coerentes. Validado no frontend (mensagem por campo) e no backend (`400` com `{ error, errors }`).

### Perfil do usuário
- [04] **Cadastrar dados complementares** (meta calórica, altura e peso), com validação — página *Configurações* (`PUT /profile`).
- [05] **Alterar dados complementares** — o mesmo formulário carrega os valores salvos e passa a ser "Alterar dados".

### Dashboard
- [06] **Meta calórica no dashboard** — lida do banco (`GET /profile`) e exibida em "Calorias / Meta Diária". Sem meta, aparece um aviso com link para cadastrar.
- [07] **Sinalização de meta ultrapassada** — o card fica vermelho, mostra "Meta ultrapassada!" e aparece um alerta com os kcal excedidos.
- Correção: o total do dia usava `getDay()` (dia da semana) em vez de `getDate()` (dia do mês) e somava refeições de outros dias.

### Métricas
- [08] **Página de métricas** (menu → *Métricas*, rota `/stats`) com dois componentes: IMC e média calórica.
- [09] **IMC e faixa** — `peso / altura²`, com a faixa da OMS destacada (abaixo do peso, normal, sobrepeso, obesidade I/II/III).
- [10] **Média calórica dos últimos 7 dias** — soma das calorias dos 7 dias (incluindo hoje, no fuso do usuário) dividida por 7, comparada à meta (diferença, % da meta e gráfico diário).

### Interface e sessão
- [11] **Logout** — botão "Sair" no menu lateral: apaga o token e volta ao login.
- [12] **Mudar as cores** — *Configurações → Aparência*: Verde, Oceano, Pôr do sol e Escuro; a escolha fica salva no navegador.

### Outros ajustes
- Gráfico de calorias por dia (últimos 7 dias) na página de métricas, com os dias acima da meta destacados.
- Aviso no dashboard quando a meta calórica ainda não foi cadastrada, com link para cadastrar.
- Cadastro de refeição: data e horário já vêm preenchidos, mensagens de erro aparecem na tela (ex.: nenhum alimento adicionado) e a data é enviada com fuso horário.
- Validação dos dados de criação de refeição no backend (400 em vez de erro não tratado).
- Busca de alimentos sem diferenciar maiúsculas/minúsculas; página de alimentos lista todos (`GET /foods/all`), sem o limite de 10.
- Correção de hooks condicionais no `DashboardPage` e no `AddMealModal`.

## Rodando localmente

```bash
cp .env.example .env   # VITE_API_URL=http://localhost:3333
npm install
npm run dev
```

## Scripts

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção (tsc -b + vite build)
npm run lint    # ESLint
```

Envie os links pelo formulário até 29/11/2026: https://forms.gle/E6SuKoebpfPULxuW6

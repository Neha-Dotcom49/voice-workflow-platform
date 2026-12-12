# Call Agent – Angular 20 UI Task

Login · Dashboard · AI Agent (List, Detail, 6-step Create wizard)

## Run
```bash
npm install
npm start        # http://localhost:4200
npm run build
```
Login: any valid email + password (min 6 chars) – auth is mocked.

## Structure
```
src/app
├─ components/   reusable UI (icon, select, modal, toggle, stepper, charts, dropzone, toast …)
├─ core/         models, mock data, services (auth, agents, toast), auth guard
├─ layout/       main layout (sidebar + router-outlet)
└─ pages/        login · dashboard · agents/{agent-list, agent-detail, agent-create/steps}
```
Code is organised with `// #region … // #endregion` blocks (and `<!-- #region -->` in templates).
Dropdowns use the reusable `<app-select>` (works with reactive forms and `[(value)]`).
Routes are lazy-loaded; layout is responsive (desktop / tablet / mobile).

//#region imports
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout.component';
//#endregion

//#region variables
export const routes: Routes = [
  // #region Public routes
  {
    path: 'login',
    title: 'Login | Call Agent',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
  },
  // #endregion

  // #region Authenticated routes (inside the main layout)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Call Agent',
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'agents',
        title: 'AI Agents | Call Agent',
        loadComponent: () => import('./pages/agents/agent-list/agent-list.component').then(m => m.AgentListComponent),
      },
      // NOTE: "create" must be declared before ":id"
      {
        path: 'agents/create',
        title: 'Create Agent | Call Agent',
        loadComponent: () => import('./pages/agents/agent-create/agent-create.component').then(m => m.AgentCreateComponent),
      },
      {
        path: 'agents/:id',
        title: 'Agent Details | Call Agent',
        loadComponent: () => import('./pages/agents/agent-detail/agent-detail.component').then(m => m.AgentDetailComponent),
      },
    ],
  },
  // #endregion

  { path: '**', redirectTo: '' },
];
//#endregion

//#region imports
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AgentService } from '../../../core/services/agent.service';
import { AGENT_TYPES, INDUSTRIES, SORTS, STATUSES } from '../../../core/data/mock-data';
import { TopbarComponent } from '../../../components/topbar/topbar.component';
import { SelectComponent } from '../../../components/select/select.component';
import { StatusBadgeComponent } from '../../../components/status-badge/status-badge.component';
import { IconComponent } from '../../../components/icon/icon.component';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-agent-list',
  standalone: true,
  imports: [TranslatePipe, RouterLink, TopbarComponent, SelectComponent, StatusBadgeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agent-list.component.html',
  styleUrl: './agent-list.component.scss',
})
//#endregion

export class AgentListComponent {
  //#region variables
  private readonly agents = inject(AgentService).agents;
  private readonly router = inject(Router);

  // #region State
  protected readonly tabs = ['All', 'Drafts'];
  protected readonly tab = signal('All');
  protected readonly query = signal('');
  protected readonly industry = signal('');
  protected readonly agentType = signal('');
  protected readonly status = signal('');
  protected readonly sort = signal('Recent');

  protected readonly industries = INDUSTRIES;
  protected readonly agentTypes = AGENT_TYPES;
  protected readonly statuses = STATUSES;
  protected readonly sorts = SORTS;
  // #endregion

  // #region Derived data (filter + sort)
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.agents().filter(a =>
      (this.tab() === 'All' || a.status === 'Draft') &&
      (!q || a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) &&
      (!this.industry() || a.industry === this.industry()) &&
      (!this.agentType() || a.agentType === this.agentType()) &&
      (!this.status() || a.status === this.status()));
    switch (this.sort()) {
      case 'Name (A-Z)': return [...list].sort((a, b) => a.name.localeCompare(b.name));
      case 'Most calls': return [...list].sort((a, b) => b.calls - a.calls);
      default: return [...list].sort((a, b) => b.createdAt - a.createdAt);
    }
  });
  // #endregion
  //#endregion

  //#region methods
  protected open(id: number): void { this.router.navigate(['/agents', id]); }
  //#endregion
}

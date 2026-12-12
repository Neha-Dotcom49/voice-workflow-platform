//#region imports
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AgentService } from '../../../core/services/agent.service';
import { ToastService } from '../../../core/services/toast.service';
import { FUNNEL, IMPROVEMENTS, LIVE_ACTIVITY, MONTHS, SCORE_METRICS, STRENGTHS } from '../../../core/data/mock-data';
import { TopbarComponent } from '../../../components/topbar/topbar.component';
import { StatusBadgeComponent } from '../../../components/status-badge/status-badge.component';
import { ScoreRingComponent } from '../../../components/score-ring/score-ring.component';
import { LineChartComponent } from '../../../components/line-chart/line-chart.component';
import { SelectComponent } from '../../../components/select/select.component';
import { ModalComponent } from '../../../components/modal/modal.component';
import { IconComponent } from '../../../components/icon/icon.component';
import { TranslateService } from '../../../core/i18n/translate.service';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-agent-detail',
  standalone: true,
  imports: [TranslatePipe, RouterLink, TopbarComponent, StatusBadgeComponent, ScoreRingComponent, LineChartComponent, SelectComponent, ModalComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agent-detail.component.html',
  styleUrl: './agent-detail.component.scss',
})
//#endregion

export class AgentDetailComponent {
  //#region variables
  private readonly i18n = inject(TranslateService);
  private readonly svc = inject(AgentService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  /** bound from the route param (:id) via withComponentInputBinding() */
  readonly id = input.required<string>();
  protected readonly agent = computed(() => this.svc.getById(Number(this.id())));

  // #region State
  protected readonly tabs = [
    { label: 'Overview', icon: 'layout' }, { label: 'Live calls', icon: 'phone' }, { label: 'Call history', icon: 'clock' },
    { label: 'Workflow', icon: 'split' }, { label: 'Knowledge base', icon: 'file' }, { label: 'Settings', icon: 'sliders' },
  ];
  protected readonly tab = signal('Overview');
  protected readonly showScore = signal(false);
  protected readonly trendRange = signal('weekly');
  // #endregion

  // #region Static data
  protected readonly metrics = SCORE_METRICS;
  protected readonly strengths = STRENGTHS;
  protected readonly improvements = IMPROVEMENTS;
  protected readonly liveActivity = LIVE_ACTIVITY;
  protected readonly funnel = FUNNEL;
  protected readonly months = MONTHS;
  protected readonly kpis = [
    { label: 'TOTAL CALLS', icon: 'phone', value: '12,482' }, { label: 'CONVERSION RATE', icon: 'target', value: '18%' },
    { label: 'CALLS TODAY', icon: 'phone', value: '482' }, { label: 'QUALIFIED LEADS', icon: 'user', value: '1,282' },
    { label: 'LIVE CALLS', icon: 'phone', value: '12' }, { label: 'APPOINTMENT BOOKED', icon: 'calendar', value: '218' },
    { label: 'AVG DURATION', icon: 'clock', value: '4m 32s' }, { label: 'ESCALATION RATE', icon: 'alert', value: '3.2%' },
  ];
  // #endregion
  //#endregion

  //#region methods
  protected testAgent(): void { this.toast.show(this.i18n.t('messages.testCallStartedTitle'), this.i18n.t('messages.testCallStartedText')); }
  protected back(): void { this.router.navigate(['/agents']); }
  //#endregion
}

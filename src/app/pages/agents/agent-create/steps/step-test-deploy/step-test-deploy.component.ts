//#region imports
import { ChangeDetectionStrategy, Component, OnDestroy, computed, output, signal } from '@angular/core';
import { LEADS, QUALITY, REPORT_ACTIONS, TRANSCRIPT, WORKFLOW_TRACE } from '../../../../../core/data/mock-data';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { DropzoneComponent } from '../../../../../components/dropzone/dropzone.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { ToggleComponent } from '../../../../../components/toggle/toggle.component';
import { IconComponent } from '../../../../../components/icon/icon.component';
import { TranslatePipe } from '../../../../../core/i18n/translate.pipe';
//#endregion

//#region types
type Stage = 'import' | 'leads' | 'call' | 'report';
//#endregion

//#region component
@Component({
  selector: 'app-step-test-deploy',
  standalone: true,
  imports: [TranslatePipe, StepActionsComponent, DropzoneComponent, ModalComponent, ToggleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-test-deploy.component.html',
  styleUrl: './step-test-deploy.component.scss',
})
//#endregion

export class StepTestDeployComponent implements OnDestroy {
  //#region variables
  readonly back = output<void>();
  readonly deployed = output<void>();

  // #region State
  protected readonly stage = signal<Stage>('import');
  protected readonly file = signal<{ name: string } | null>(null);
  protected readonly q = signal('');
  protected readonly sel = signal<Set<string>>(new Set());
  protected readonly shown = signal<typeof TRANSCRIPT>([]);
  protected readonly showDeploy = signal(false);
  protected readonly aiDisclosure = signal(true);
  protected readonly restricted = signal(true);
  protected readonly topics = signal(['Politics', 'Religion', 'Competitor pricing']);
  private timer?: ReturnType<typeof setInterval>;
  // #endregion

  // #region Static / derived
  protected readonly quality = QUALITY;
  protected readonly trace = WORKFLOW_TRACE;
  protected readonly actions = REPORT_ACTIONS;
  protected readonly kpis = [{ v: '4:37', l: 'Call duration' }, { v: '87', l: 'Lead score' }, { v: '94%', l: 'AI confidence' }, { v: 'High', l: 'Intent' }];
  protected readonly leads = computed(() => {
    const q = this.q().trim().toLowerCase();
    return LEADS.filter(l => !q || l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q));
  });
  protected readonly allChecked = computed(() => this.leads().length > 0 && this.leads().every(l => this.sel().has(l.email)));
  // #endregion
  //#endregion

  //#region methods
  // #region Actions
  protected onFile(files: File[]): void { this.file.set({ name: files[0].name }); }
  protected toggle(email: string): void { this.sel.update(s => { const n = new Set(s); n.has(email) ? n.delete(email) : n.add(email); return n; }); }
  protected toggleAll(): void { this.sel.set(this.allChecked() ? new Set() : new Set(this.leads().map(l => l.email))); }

  protected startCall(): void {
    this.stage.set('call'); this.shown.set([]); this.clear();
    let i = 0;
    this.timer = setInterval(() => {                       // simulate streaming transcript
      if (i >= TRANSCRIPT.length) { this.clear(); return; }
      this.shown.update(s => [...s, TRANSCRIPT[i++]]);
    }, 1200);
  }
  protected endCall(): void { this.clear(); this.stage.set('report'); }
  protected addTopic(): void { this.topics.update(t => [...t, `Topic ${t.length + 1}`]); }
  protected confirmDeploy(): void { this.showDeploy.set(false); this.deployed.emit(); }

  private clear(): void { if (this.timer) { clearInterval(this.timer); this.timer = undefined; } }
  ngOnDestroy(): void { this.clear(); }
  // #endregion
  //#endregion
}

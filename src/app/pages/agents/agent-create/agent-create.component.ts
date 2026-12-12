//#region imports
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgentService } from '../../../core/services/agent.service';
import { ToastService } from '../../../core/services/toast.service';
import { TopbarComponent } from '../../../components/topbar/topbar.component';
import { Step, StepperComponent } from '../../../components/stepper/stepper.component';
import {
  StepBasicsComponent, StepBehaviorComponent, StepVoiceComponent,
  StepKnowledgeComponent, StepCallflowComponent, StepTestDeployComponent,
} from './steps';
import { TranslateService } from '../../../core/i18n/translate.service';
//#endregion

//#region component
@Component({
  selector: 'app-agent-create',
  standalone: true,
  imports: [TopbarComponent, StepperComponent, StepBasicsComponent, StepBehaviorComponent, StepVoiceComponent, StepKnowledgeComponent, StepCallflowComponent, StepTestDeployComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './agent-create.component.html',
  styleUrl: './agent-create.component.scss',
})
//#endregion

export class AgentCreateComponent {
  //#region variables
  private readonly i18n = inject(TranslateService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly agents = inject(AgentService);
  private readonly toast = inject(ToastService);

  // #region State
  protected readonly step = signal(0);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    industry: ['', Validators.required],
    role: ['', Validators.required],
    primaryLanguage: ['', Validators.required],
    secondaryLanguage: [''],
    goal: [''],
  });
  protected readonly steps = computed<Step[]>(() => {
    const role = this.form.controls.role.value;
    const sub = (i: number, def: string) => (this.step() > i && role ? role : def);
    return [
      { title: 'wizard.basicSetUp', sub: sub(0, 'wizard.agentBasics') },
      { title: 'wizard.defineBehavior', sub: sub(1, 'wizard.agentPersonality') },
      { title: 'wizard.voiceSetup', sub: sub(2, 'wizard.voiceSettings') },
      { title: 'wizard.knowledgeBase', sub: sub(3, 'wizard.knowledgeTraining') },
      { title: 'wizard.callflow', sub: sub(4, 'wizard.callLogic') },
      { title: 'wizard.testDeploy', sub: 'wizard.goLive' },
    ];
  });
  // #endregion
  //#endregion

  //#region methods
  // #region Navigation
  protected next(): void { this.step.update(s => Math.min(s + 1, 5)); }
  protected back(): void { this.step.update(s => Math.max(s - 1, 0)); }
  // #endregion

  // #region Deploy
  protected deploy(): void {
    const v = this.form.getRawValue();
    this.agents.add({
      name: v.name, description: v.goal || `${v.role} for ${v.industry}.`, icon: 'bot', color: '#6d3df5',
      tags: [v.industry.toUpperCase(), v.role.toUpperCase()], industry: v.industry, agentType: v.role, calls: 0, status: 'Deployed',
    });
    this.toast.show(this.i18n.t('messages.agentDeployedTitle'), this.i18n.t('messages.agentDeployedText'));
    this.router.navigate(['/agents']);
  }
  // #endregion
  //#endregion
}

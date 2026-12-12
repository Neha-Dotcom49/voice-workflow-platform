//#region imports
import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { AI_SUGGESTIONS, DEFAULT_INSTRUCTIONS, HANDLING_RULES, PERSONALITIES, TONES } from '../../../../../core/data/mock-data';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { ToggleComponent } from '../../../../../components/toggle/toggle.component';
import { IconComponent } from '../../../../../components/icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-step-behavior',
  standalone: true,
  imports: [StepActionsComponent, ToggleComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-behavior.component.html',
  styleUrl: './step-behavior.component.scss',
})
//#endregion

export class StepBehaviorComponent {
  //#region variables
  readonly back = output<void>();
  readonly next = output<void>();

  // #region State
  protected readonly modes = ['Simple Mode', 'Advanced Prompt'];
  protected readonly mode = signal('Simple Mode');
  protected readonly tone = signal('Professional');
  protected readonly personality = signal('Conversational');
  protected readonly ruleState = signal(HANDLING_RULES.map(() => true));
  protected readonly instructions = signal(DEFAULT_INSTRUCTIONS);
  protected readonly capabilities = ['KB Answers', 'Smart Follow-Ups', 'Workflow Resume', 'Human Escalation'];
  // #endregion

  protected readonly tones = TONES;
  protected readonly personalities = PERSONALITIES;
  protected readonly rules = HANDLING_RULES;
  protected readonly suggestions = AI_SUGGESTIONS;
  //#endregion

  //#region methods
  protected setRule(i: number, v: boolean): void { this.ruleState.update(s => s.map((x, k) => (k === i ? v : x))); }
  //#endregion
}

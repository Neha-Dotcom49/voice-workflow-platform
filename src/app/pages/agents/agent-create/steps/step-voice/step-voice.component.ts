//#region imports
import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { VOICES } from '../../../../../core/data/mock-data';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { IconComponent } from '../../../../../components/icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-step-voice',
  standalone: true,
  imports: [StepActionsComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-voice.component.html',
  styleUrl: './step-voice.component.scss',
})
//#endregion

export class StepVoiceComponent {
  //#region variables
  readonly back = output<void>();
  readonly next = output<void>();
  protected readonly voices = VOICES;
  protected readonly selected = signal('v1');
  protected readonly playing = signal('');
  protected readonly speed = signal(1);
  protected readonly emotion = signal(68);
  //#endregion

  //#region methods
  protected toggle(id: string): void { this.playing.update(p => (p === id ? '' : id)); }
  //#endregion
}

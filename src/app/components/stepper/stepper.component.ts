//#region imports
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
//#endregion

//#region types
export interface Step { title: string; sub: string; }
//#endregion

//#region component
@Component({
  selector: 'app-stepper',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
//#endregion

export class StepperComponent {
  //#region variables
  readonly steps = input.required<Step[]>();
  readonly current = input(0);
  readonly go = output<number>();
  //#endregion
}

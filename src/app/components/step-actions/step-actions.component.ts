//#region imports
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-step-actions',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-actions.component.html',
  styleUrl: './step-actions.component.scss',
})
//#endregion

export class StepActionsComponent {
  //#region variables
  readonly showBack = input(true);
  readonly nextLabel = input('buttons.next');
  readonly nextDisabled = input(false);
  readonly back = output<void>();
  readonly next = output<void>();
  //#endregion
}

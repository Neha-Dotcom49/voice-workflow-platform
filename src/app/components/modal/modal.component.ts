//#region imports
import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
//#endregion

export class ModalComponent {
  //#region variables
  readonly title = input.required<string>();
  readonly width = input(420);
  readonly confirmLabel = input('buttons.save');
  readonly cancelLabel = input('buttons.cancel');
  readonly confirmDisabled = input(false);
  readonly closed = output<void>();
  readonly confirmed = output<void>();
  //#endregion

  //#region methods
  @HostListener('document:keydown.escape') onEsc(): void { this.closed.emit(); }
  //#endregion
}

//#region imports
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';
import { IconComponent } from '../icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss',
})
//#endregion

export class ToastComponent {
  //#region variables
  protected readonly svc = inject(ToastService);
  //#endregion
}

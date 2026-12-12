//#region imports
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
//#endregion

//#region component
@Component({
  selector: 'app-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
//#endregion

export class StatusBadgeComponent {
  //#region variables
  readonly status = input.required<string>();
  //#endregion
}

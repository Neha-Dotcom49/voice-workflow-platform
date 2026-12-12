//#region imports
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StatCardData } from '../../core/models';
import { IconComponent } from '../icon/icon.component';
//#endregion

//#region component
@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
//#endregion

export class StatCardComponent {
  //#region variables
  readonly stat = input.required<StatCardData>();
  //#endregion
}

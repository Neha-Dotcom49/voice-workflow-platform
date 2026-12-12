//#region imports
import { ChangeDetectionStrategy, Component, model } from '@angular/core';
//#endregion

//#region component
@Component({
  selector: 'app-toggle',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toggle.component.html',
  styleUrl: './toggle.component.scss',
})
//#endregion

export class ToggleComponent {
  //#region variables
  readonly checked = model(false);
  //#endregion
}

//#region imports
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
//#endregion

//#region component
@Component({
  selector: 'app-score-ring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './score-ring.component.html',
  styleUrl: './score-ring.component.scss',
})
//#endregion

export class ScoreRingComponent {
  //#region variables
  readonly score = input(82);
  readonly size = input(130);
  readonly color = input('#16a34a');
  readonly label = input('AI SCORE');
  readonly thick = input(10);
  protected readonly dash = computed(() => { const c = 2 * Math.PI * 42; return `${(c * this.score()) / 100} ${c}`; });
  //#endregion
}

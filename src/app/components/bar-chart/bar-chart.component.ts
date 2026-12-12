//#region imports
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
//#endregion

//#region component
@Component({
  selector: 'app-bar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bar-chart.component.html',
  styleUrl: './bar-chart.component.scss',
})
//#endregion

export class BarChartComponent {
  //#region variables
  readonly labels = input.required<string[]>();
  readonly values = input.required<number[]>();
  protected readonly W = 360; protected readonly H = 230; protected readonly L = 32;
  private readonly T = 10; private readonly B = 26;
  private readonly max = computed(() => Math.ceil(Math.max(...this.values()) / 25) * 25);

  protected readonly grid = computed(() => {
    const n = this.max() / 25;
    return Array.from({ length: n + 1 }, (_, i) => ({ v: i * 25, y: this.y(i * 25) }));
  });
  protected readonly bars = computed(() => {
    const n = this.values().length, slot = (this.W - this.L - 6) / n, w = slot * 0.4;
    return this.values().map((v, i) => ({ label: this.labels()[i], x: this.L + i * slot + (slot - w) / 2, w, y: this.y(v), h: this.y(0) - this.y(v) }));
  });
  //#endregion

  //#region methods
  private y(v: number): number { return this.T + (this.H - this.T - this.B) * (1 - v / this.max()); }
  //#endregion
}

//#region imports
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
//#endregion

//#region types
/** Lightweight SVG area/line chart (no 3rd-party chart library needed). */
//#endregion

//#region component
@Component({
  selector: 'app-line-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './line-chart.component.html',
  styleUrl: './line-chart.component.scss',
})
//#endregion

export class LineChartComponent {
  //#region variables
  readonly labels = input.required<string[]>();
  /** series[0] = area (calls), series[1] = line (conversion) */
  readonly series = input.required<number[][]>();

  protected readonly W = 520; protected readonly H = 230;
  protected readonly L = 34; protected readonly R = 10; private readonly T = 10; private readonly B = 26;

  private readonly max = computed(() => Math.ceil(Math.max(...this.series().flat()) / 100) * 100);
  protected readonly grid = computed(() => {
    const steps = this.max() / 100;
    return Array.from({ length: steps + 1 }, (_, i) => ({ y: this.y(i * 100), label: String(i * 100) }));
  });
  protected points = (s: number) => this.series()[s].map((v, i, a) => [this.x(i, a.length), this.y(v)] as [number, number]);
  protected line = (s: number) => this.smooth(this.points(s));
  protected readonly area = computed(() => {
    const p = this.points(0);
    return `${this.smooth(p)} L${p[p.length - 1][0]},${this.y(0)} L${p[0][0]},${this.y(0)} Z`;
  });
  //#endregion

  //#region methods
  private x(i: number, n: number): number { return this.L + (i * (this.W - this.L - this.R)) / (n - 1); }
  private y(v: number): number { return this.T + (this.H - this.T - this.B) * (1 - v / this.max()); }
  private smooth(p: [number, number][]): string {
    return p.map((pt, i) => {
      if (!i) return `M${pt[0]},${pt[1]}`;
      const mx = (p[i - 1][0] + pt[0]) / 2;
      return `C${mx},${p[i - 1][1]} ${mx},${pt[1]} ${pt[0]},${pt[1]}`;
    }).join(' ');
  }
  //#endregion
}

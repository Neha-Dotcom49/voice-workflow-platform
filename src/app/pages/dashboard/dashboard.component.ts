//#region imports
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TopbarComponent } from '../../components/topbar/topbar.component';
import { StatCardComponent } from '../../components/stat-card/stat-card.component';
import { LineChartComponent } from '../../components/line-chart/line-chart.component';
import { BarChartComponent } from '../../components/bar-chart/bar-chart.component';
import { SelectComponent } from '../../components/select/select.component';
import { IconComponent } from '../../components/icon/icon.component';
import { ACTIVITY, CALLS_SERIES, CAMPAIGN_LABELS, CAMPAIGN_VALUES, CONVERSION_SERIES, LIVE_CALLS, MONTHS, STATS_BY_PERIOD } from '../../core/data/mock-data';
//#endregion

//#region component
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TopbarComponent, StatCardComponent, LineChartComponent, BarChartComponent, SelectComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
//#endregion

export class DashboardComponent {
  //#region variables
  // #region State
  protected readonly periods = ['Daily', 'Weekly', 'Monthly'];
  protected readonly period = signal('Daily');
  protected readonly stats = computed(() => STATS_BY_PERIOD[this.period()]);
  protected readonly callsRange = signal('Monthly');
  protected readonly campaignRange = signal('Last week');
  protected readonly activityRange = signal('Today');
  // #endregion

  // #region Static data
  protected readonly months = MONTHS;
  protected readonly callsSeries = CALLS_SERIES;
  protected readonly conversionSeries = CONVERSION_SERIES;
  protected readonly campaignLabels = CAMPAIGN_LABELS;
  protected readonly campaignValues = CAMPAIGN_VALUES;
  protected readonly liveCalls = LIVE_CALLS;
  protected readonly activity = ACTIVITY;
  // #endregion
  //#endregion
}

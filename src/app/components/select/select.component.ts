//#region imports
import { ChangeDetectionStrategy, Component, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { IconComponent } from '../icon/icon.component';
//#endregion

//#region types
/**
 * Reusable dropdown (<select>).
 * Works with reactive forms (formControlName) AND two-way binding ([(value)]).
 */
//#endregion

//#region component
@Component({
  selector: 'app-select',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SelectComponent), multi: true }],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
})
//#endregion

export class SelectComponent implements ControlValueAccessor {
  //#region variables
  // #region Inputs / state
  readonly options = input<string[]>([]);
  readonly placeholder = input('Select');
  readonly icon = input('');
  readonly compact = input(false);
  readonly clearable = input(false);
  readonly invalid = input(false);
  readonly inputId = input('');
  readonly ariaLabel = input('');
  readonly value = model('');
  protected readonly isDisabled = signal(false);
  // #endregion
  //#endregion

  //#region methods
  // #region ControlValueAccessor
  private onChangeFn: (v: string) => void = () => {};
  protected onTouched: () => void = () => {};

  writeValue(v: string | null): void { this.value.set(v ?? ''); }
  registerOnChange(fn: (v: string) => void): void { this.onChangeFn = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(d: boolean): void { this.isDisabled.set(d); }
  // #endregion

  protected onSelect(e: Event): void {
    const v = (e.target as HTMLSelectElement).value;
    this.value.set(v);
    this.onChangeFn(v);
  }
  //#endregion
}

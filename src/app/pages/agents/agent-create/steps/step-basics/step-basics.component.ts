//#region imports
import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { INDUSTRIES, LANGUAGES, ROLES } from '../../../../../core/data/mock-data';
import { SelectComponent } from '../../../../../components/select/select.component';
import { StepActionsComponent } from '../../../../../components/step-actions/step-actions.component';
import { TranslatePipe } from '../../../../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-step-basics',
  standalone: true,
  imports: [TranslatePipe, ReactiveFormsModule, SelectComponent, StepActionsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './step-basics.component.html',
  styleUrl: './step-basics.component.scss',
})
//#endregion

export class StepBasicsComponent {
  //#region variables
  readonly form = input.required<FormGroup>();
  readonly next = output<void>();

  protected readonly industries = INDUSTRIES;
  protected readonly roles = ROLES;
  protected readonly languages = LANGUAGES;
  private readonly submitted = signal(false);
  //#endregion

  //#region methods
  protected bad(name: string): boolean {
    const c = this.form().get(name);
    return !!c && c.invalid && (c.touched || c.dirty || this.submitted());
  }
  protected submit(): void {
    this.submitted.set(true);
    this.form().markAllAsTouched();
    if (this.form().valid) this.next.emit();
  }
  //#endregion
}

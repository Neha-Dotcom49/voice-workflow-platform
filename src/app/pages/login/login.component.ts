//#region imports
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { IconComponent } from '../../components/icon/icon.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
//#endregion

//#region component
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [TranslatePipe, ReactiveFormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
//#endregion

export class LoginComponent {
  //#region variables
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // #region State
  protected readonly loading = signal(false);
  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  protected readonly features = [
    { icon: 'user', title: 'auth.features.human.title', text: 'auth.features.human.text' },
    { icon: 'zap', title: 'auth.features.instant.title', text: 'auth.features.instant.text' },
    { icon: 'clock', title: 'auth.features.available.title', text: 'auth.features.available.text' },
  ];
  protected readonly bars = Array.from({ length: 150 }, (_, i) => {
    const x = i * (520 / 150), d = Math.abs(i - 75) / 75;
    const h = 4 + (1 - d) ** 1.5 * 70 * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7)));
    return { x, h: i > 55 && i < 95 ? 0 : h };
  });
  // #endregion
  //#endregion

  //#region methods
  // #region Actions
  protected invalid(name: 'email' | 'password'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading.set(true);
    setTimeout(() => {               // simulate API latency
      this.auth.login(this.form.controls.email.value);
      this.router.navigateByUrl('/dashboard');
    }, 500);
  }
  // #endregion
  //#endregion
}

//#region imports
import { ChangeDetectionStrategy, Component, ElementRef, HostListener, inject, input, signal } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { Router } from '@angular/router';
import { TranslateService } from '../../core/i18n/translate.service';
import { AuthService } from '../../core/services/auth.service';
//#endregion

//#region component
@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [TranslatePipe, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
//#endregion
export class TopbarComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly i18n = inject(TranslateService);

  protected readonly panelOpen = signal(false);
  protected readonly userName = this.i18n.t('layout.userName');
  protected readonly initials = this.userName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  protected readonly email = this.auth.user;

  protected togglePanel(): void { this.panelOpen.update(v => !v); }

  protected logout(): void {
    this.panelOpen.set(false);
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  @HostListener('document:click', ['$event'])
  protected onDocClick(e: Event): void {
    if (!this.host.nativeElement.contains(e.target as Node)) this.panelOpen.set(false);
  }
  @HostListener('document:keydown.escape')
  protected onEsc(): void { this.panelOpen.set(false); }
}

//#region imports
import { Injectable, signal } from '@angular/core';
//#endregion

//#region types
/** Mock authentication – replace with a real API call later. */
//#endregion

//#region service
@Injectable({ providedIn: 'root' })
//#endregion

export class AuthService {
  //#region variables
  private readonly KEY = 'call-agent:user';
  private readonly _user = signal<string | null>(this.read());

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = () => !!this._user();
  //#endregion

  //#region methods
  login(email: string): void {
    this._user.set(email);
    this.write(email);
  }

  logout(): void {
    this._user.set(null);
    this.write(null);
  }

  // #region storage helpers
  private read(): string | null {
    try { return sessionStorage.getItem(this.KEY); } catch { return null; }
  }
  private write(v: string | null): void {
    try { v ? sessionStorage.setItem(this.KEY, v) : sessionStorage.removeItem(this.KEY); } catch { /* ignore */ }
  }
  // #endregion
  //#endregion
}

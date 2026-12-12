//#region imports
import { Injectable, signal } from '@angular/core';
//#endregion

//#region types
export interface Toast { title: string; message: string; }
//#endregion

//#region service
@Injectable({ providedIn: 'root' })
//#endregion

export class ToastService {
  //#region variables
  readonly toast = signal<Toast | null>(null);
  private timer?: ReturnType<typeof setTimeout>;
  //#endregion

  //#region methods
  show(title: string, message: string, ms = 4000): void {
    clearTimeout(this.timer);
    this.toast.set({ title, message });
    this.timer = setTimeout(() => this.toast.set(null), ms);
  }

  dismiss(): void {
    clearTimeout(this.timer);
    this.toast.set(null);
  }
  //#endregion
}

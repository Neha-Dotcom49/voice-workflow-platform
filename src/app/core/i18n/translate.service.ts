//#region imports
import { Injectable } from '@angular/core';
import en from './en.json';
//#endregion

//#region service
@Injectable({ providedIn: 'root' })
//#endregion

export class TranslateService {
  //#region variables
  private readonly dict: Record<string, unknown> = en;
  //#endregion

  //#region methods
  /** t('buttons.back') or t('wizard.step', { no: 2 }). Returns the key itself when no translation exists. */
  t(key: string, params?: Record<string, string | number>): string {
    const found = key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), this.dict);
    const text = typeof found === 'string' ? found : key;
    return params ? text.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, p: string) => String(params[p] ?? '')) : text;
  }
  //#endregion
}

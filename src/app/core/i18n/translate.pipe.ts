//#region imports
import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from './translate.service';
//#endregion

//#region pipe
@Pipe({ name: 't', standalone: true })
//#endregion

export class TranslatePipe implements PipeTransform {
  //#region variables
  private readonly i18n = inject(TranslateService);
  //#endregion

  //#region methods
  transform(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }
  //#endregion
}

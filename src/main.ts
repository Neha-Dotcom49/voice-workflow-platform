//#region imports
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
//#endregion

//#region variables
bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
//#endregion

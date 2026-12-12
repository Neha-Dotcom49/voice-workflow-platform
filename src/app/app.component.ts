//#region imports
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//#endregion

//#region component
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
//#endregion

export class AppComponent {}

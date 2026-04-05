import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * App — Root component.
 * Renders the router outlet which resolves to the Shell layout.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {}

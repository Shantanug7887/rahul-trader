import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';          // ✅ ADD
import { CommonModule } from '@angular/common';        // ✅ ADD
import { Header } from './header/header';
import { Fooder } from './fooder/fooder';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,          // ✅ REQUIRED
    RouterOutlet,
    Header,
    Fooder
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('rahul-tader');
}


// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Header } from './header/header';
// import { Fooder } from './fooder/fooder';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, Header, Fooder],
//   templateUrl: './app.html',
//   styleUrls: ['./app.css'],
// })
// export class App {
//   // Reactive signal for title (Angular 16+)
//   protected readonly title = signal('rahul-tader');
// }

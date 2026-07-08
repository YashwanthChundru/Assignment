import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>Page not found</h1>
      <p>The route you followed doesn't exist in this dashboard.</p>
      <a routerLink="/dashboard">Back to Dashboard</a>
    </div>
  `,
  styles: [`
    .not-found {
      padding: 4rem 1rem;
      text-align: center;
    }
    .not-found h1 {
      margin: 0 0 0.5rem;
    }
    .not-found p {
      color: var(--muted);
      margin: 0 0 1.5rem;
    }
    .not-found a {
      color: #2b5fd9;
      font-weight: 600;
    }
  `]
})
export class NotFoundComponent {}

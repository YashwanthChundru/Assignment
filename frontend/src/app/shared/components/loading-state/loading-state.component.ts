import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  template: `
    <div class="loading-state">
      <span class="loading-state__spinner"></span>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [`
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.9rem;
      padding: 3rem 1rem;
      color: var(--muted);
    }
    .loading-state__spinner {
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      border: 3px solid rgba(19, 45, 88, 0.15);
      border-top-color: rgba(19, 45, 88, 0.7);
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoadingStateComponent {
  @Input() message = 'Loading...';
}

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="error-state">
      <p class="error-state__title">{{ title }}</p>
      <p class="error-state__message">{{ message }}</p>
      <button *ngIf="retryable" type="button" class="error-state__retry" (click)="retry.emit()">
        Try again
      </button>
      <div class="error-state__actions">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .error-state {
      padding: 2.4rem 1.5rem;
      border: 1px solid rgba(192, 70, 59, 0.25);
      border-radius: 18px;
      background: rgba(255, 245, 243, 0.9);
      text-align: center;
    }
    .error-state__title {
      margin: 0 0 0.5rem;
      font-weight: 700;
      color: #c0463b;
      font-size: 1.05rem;
    }
    .error-state__message {
      margin: 0;
      color: var(--muted);
    }
    .error-state__retry {
      margin-top: 1.1rem;
      padding: 0.55rem 1.3rem;
      border: 1px solid rgba(192, 70, 59, 0.4);
      border-radius: 999px;
      background: #ffffff;
      color: #c0463b;
      font-weight: 600;
      cursor: pointer;
    }
    .error-state__retry:hover {
      background: rgba(192, 70, 59, 0.08);
    }
    .error-state__actions {
      margin-top: 0.9rem;
      font-weight: 600;
    }
    .error-state__actions:empty {
      display: none;
    }
  `]
})
export class ErrorStateComponent {
  @Input() title = 'Something went wrong';
  @Input() message = 'Please try again in a moment.';
  @Input() retryable = true;
  @Output() retry = new EventEmitter<void>();
}

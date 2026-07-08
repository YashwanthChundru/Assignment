import { Component, Input } from '@angular/core';

export type StatTone = 'neutral' | 'good' | 'warn' | 'bad';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  template: `
    <article class="stat-card">
      <p class="stat-card__label">{{ label }}</p>
      <p class="stat-card__value" [class]="'stat-card__value--' + tone">{{ value }}</p>
    </article>
  `,
  styles: [`
    .stat-card {
      padding: 1.1rem 1.3rem;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: var(--panel);
      box-shadow: var(--shadow);
    }
    .stat-card__label {
      margin: 0 0 0.5rem;
      font-size: 0.82rem;
      color: var(--muted);
    }
    .stat-card__value {
      margin: 0;
      font-size: 1.9rem;
      font-weight: 700;
      line-height: 1;
    }
    .stat-card__value--neutral { color: var(--ink); }
    .stat-card__value--good { color: #1e7d43; }
    .stat-card__value--warn { color: #b5750f; }
    .stat-card__value--bad { color: #c0463b; }
  `]
})
export class StatCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string | number;
  @Input() tone: StatTone = 'neutral';
}

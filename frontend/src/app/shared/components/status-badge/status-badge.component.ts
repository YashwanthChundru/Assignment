import { Component, Input } from '@angular/core';

export type BadgeStatus = 'HEALTHY' | 'DEGRADED' | 'DOWN' | 'ONLINE' | 'OFFLINE' | 'UP';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="status-badge" [class]="'status-badge--' + toneClass">
    <span class="status-badge__dot"></span>{{ status }}
  </span>`,
  styles: [`
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.03em;
    }
    .status-badge__dot {
      width: 0.45rem;
      height: 0.45rem;
      border-radius: 50%;
      background: currentColor;
    }
    .status-badge--good {
      color: #1e7d43;
      background: rgba(30, 125, 67, 0.12);
    }
    .status-badge--warn {
      color: #b5750f;
      background: rgba(181, 117, 15, 0.14);
    }
    .status-badge--bad {
      color: #c0463b;
      background: rgba(192, 70, 59, 0.13);
    }
  `]
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: BadgeStatus;

  get toneClass(): 'good' | 'warn' | 'bad' {
    if (this.status === 'HEALTHY' || this.status === 'ONLINE' || this.status === 'UP') {
      return 'good';
    }
    if (this.status === 'DEGRADED') {
      return 'warn';
    }
    return 'bad';
  }
}

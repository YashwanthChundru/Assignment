import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="donut">
      <div class="donut__ring" [style.background]="gradient"></div>
      <div class="donut__center">
        <span class="donut__value">{{ centerValue }}</span>
        <span class="donut__label">{{ centerLabel }}</span>
      </div>
    </div>
    <ul class="donut__legend">
      <li *ngFor="let segment of segments">
        <span class="donut__swatch" [style.background]="segment.color"></span>
        <span class="donut__legend-label">{{ segment.label }}</span>
        <span class="donut__legend-value">{{ segment.value }} ({{ percentOf(segment) }}%)</span>
      </li>
    </ul>
  `,
  styles: [`
    :host {
      display: flex;
      align-items: center;
      gap: 1.75rem;
      flex-wrap: wrap;
    }
    .donut {
      position: relative;
      width: 140px;
      height: 140px;
      flex-shrink: 0;
    }
    .donut__ring {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 25px));
      mask: radial-gradient(farthest-side, transparent calc(100% - 26px), #000 calc(100% - 25px));
    }
    .donut__center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .donut__value {
      font-size: 1.6rem;
      font-weight: 700;
      color: var(--ink);
    }
    .donut__label {
      font-size: 0.75rem;
      color: var(--muted);
    }
    .donut__legend {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      min-width: 12rem;
    }
    .donut__legend li {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      font-size: 0.9rem;
    }
    .donut__swatch {
      width: 0.65rem;
      height: 0.65rem;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .donut__legend-label {
      font-weight: 600;
      flex: 1;
    }
    .donut__legend-value {
      color: var(--muted);
    }
  `]
})
export class DonutChartComponent {
  @Input({ required: true }) segments: DonutSegment[] = [];
  @Input() centerValue: string | number = '';
  @Input() centerLabel = '';

  get total(): number {
    return this.segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  }

  get gradient(): string {
    if (this.segments.every((segment) => segment.value === 0)) {
      return 'conic-gradient(rgba(18, 31, 55, 0.08) 0deg 360deg)';
    }
    let cursor = 0;
    const stops: string[] = [];
    for (const segment of this.segments) {
      const start = (cursor / this.total) * 360;
      cursor += segment.value;
      const end = (cursor / this.total) * 360;
      if (segment.value > 0) {
        stops.push(`${segment.color} ${start}deg ${end}deg`);
      }
    }
    return `conic-gradient(${stops.join(', ')})`;
  }

  percentOf(segment: DonutSegment): number {
    return Math.round((segment.value / this.total) * 1000) / 10;
  }
}

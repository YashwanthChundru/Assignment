import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WanPoint } from '../../../core/models';

export interface LineChartSeries {
  name: string;
  color: string;
  points: WanPoint[];
}

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 220;
const PADDING_X = 8;
const PADDING_TOP = 12;
const PADDING_BOTTOM = 28;

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <svg
      class="line-chart"
      [attr.viewBox]="'0 0 ' + viewWidth + ' ' + viewHeight"
      preserveAspectRatio="none"
      role="img"
      aria-label="WAN bandwidth history"
    >
      <line
        *ngFor="let gridline of gridlines"
        class="line-chart__grid"
        [attr.x1]="paddingX"
        [attr.x2]="viewWidth - paddingX"
        [attr.y1]="gridline"
        [attr.y2]="gridline"
      />
      <path
        *ngFor="let series of renderedSeries"
        class="line-chart__path"
        [attr.d]="series.path"
        [attr.stroke]="series.color"
        fill="none"
      />
    </svg>
    <div class="line-chart__axis">
      <span>{{ firstLabel }}</span>
      <span>{{ midLabel }}</span>
      <span>{{ lastLabel }}</span>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    .line-chart {
      width: 100%;
      height: 220px;
      display: block;
    }
    .line-chart__grid {
      stroke: rgba(18, 31, 55, 0.08);
      stroke-width: 1;
    }
    .line-chart__path {
      stroke-width: 2.25;
      vector-effect: non-scaling-stroke;
    }
    .line-chart__axis {
      display: flex;
      justify-content: space-between;
      margin-top: 0.4rem;
      font-size: 0.78rem;
      color: var(--muted);
    }
  `]
})
export class LineChartComponent {
  @Input({ required: true }) series: LineChartSeries[] = [];

  readonly viewWidth = VIEW_WIDTH;
  readonly viewHeight = VIEW_HEIGHT;
  readonly paddingX = PADDING_X;

  get gridlines(): number[] {
    const usableHeight = this.viewHeight - PADDING_TOP - PADDING_BOTTOM;
    return [0, 0.25, 0.5, 0.75, 1].map((fraction) => PADDING_TOP + usableHeight * fraction);
  }

  private get allPoints(): WanPoint[] {
    return this.series.flatMap((s) => s.points);
  }

  private get maxValue(): number {
    const max = Math.max(1, ...this.allPoints.map((p) => p.mbps));
    return max * 1.15;
  }

  private get timeRange(): { min: number; max: number } {
    const timestamps = this.allPoints.map((p) => p.timestamp);
    return { min: Math.min(...timestamps), max: Math.max(...timestamps) };
  }

  get renderedSeries(): { name: string; color: string; path: string }[] {
    const { min, max } = this.timeRange;
    const span = Math.max(1, max - min);
    const usableWidth = this.viewWidth - PADDING_X * 2;
    const usableHeight = this.viewHeight - PADDING_TOP - PADDING_BOTTOM;

    return this.series.map((s) => {
      const path = s.points
        .map((point, index) => {
          const x = PADDING_X + ((point.timestamp - min) / span) * usableWidth;
          const y = PADDING_TOP + usableHeight - (point.mbps / this.maxValue) * usableHeight;
          return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(' ');
      return { name: s.name, color: s.color, path };
    });
  }

  private formatTime(timestamp: number): string {
    return new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit', hour12: false }).format(
      new Date(timestamp)
    );
  }

  get firstLabel(): string {
    const points = this.allPoints;
    return points.length ? this.formatTime(this.timeRange.min) : '';
  }

  get lastLabel(): string {
    const points = this.allPoints;
    return points.length ? this.formatTime(this.timeRange.max) : '';
  }

  get midLabel(): string {
    const points = this.allPoints;
    if (!points.length) {
      return '';
    }
    const { min, max } = this.timeRange;
    return this.formatTime(min + (max - min) / 2);
  }
}

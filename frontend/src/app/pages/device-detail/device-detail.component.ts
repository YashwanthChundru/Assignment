import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { DeviceDetailResponse, WanHistoryResponse, WanRangeKey } from '../../core/models';
import { SdwanApiService } from '../../core/sdwan-api.service';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { LineChartComponent, LineChartSeries } from '../../shared/components/line-chart/line-chart.component';
import { LoadingStateComponent } from '../../shared/components/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

const SERIES_COLORS: Record<string, string> = {
  WAN1: '#2b5fd9',
  WAN2: '#2f9e58'
};

const RANGE_OPTIONS: { key: WanRangeKey; label: string }[] = [
  { key: '1h', label: 'Last 1 Hour' },
  { key: '6h', label: 'Last 6 Hours' },
  { key: '24h', label: 'Last 24 Hours' },
  { key: '7d', label: 'Last 7 Days' }
];

@Component({
  selector: 'app-device-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    PageHeaderComponent,
    StatusBadgeComponent,
    LoadingStateComponent,
    ErrorStateComponent,
    LineChartComponent
  ],
  templateUrl: './device-detail.component.html',
  styleUrls: ['./device-detail.component.css']
})
export class DeviceDetailComponent implements OnInit, OnDestroy {
  private readonly api = inject(SdwanApiService);
  private readonly route = inject(ActivatedRoute);
  private paramSub?: Subscription;
  private currentDeviceId = '';

  protected readonly rangeOptions = RANGE_OPTIONS;
  protected readonly selectedRange = signal<WanRangeKey>('6h');

  protected readonly device = signal<DeviceDetailResponse | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly notFound = signal(false);
  protected readonly lastUpdated = signal('Just now');

  protected readonly history = signal<WanHistoryResponse | null>(null);
  protected readonly historyLoading = signal(true);
  protected readonly historyError = signal(false);

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const deviceId = params.get('deviceId') ?? '';
      this.currentDeviceId = deviceId;
      this.loadDevice();
      this.loadHistory();
    });
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }

  loadDevice(): void {
    const deviceId = this.currentDeviceId;
    this.loading.set(true);
    this.error.set(false);
    this.notFound.set(false);
    this.api.getDevice(deviceId).subscribe({
      next: (data) => {
        this.device.set(data);
        this.loading.set(false);
        this.lastUpdated.set('Just now');
      },
      error: (err) => {
        this.loading.set(false);
        if (err?.status === 404) {
          this.notFound.set(true);
        } else {
          this.error.set(true);
        }
      }
    });
  }

  loadHistory(): void {
    const deviceId = this.currentDeviceId;
    this.historyLoading.set(true);
    this.historyError.set(false);
    this.api.getWanHistory(deviceId, this.selectedRange()).subscribe({
      next: (data) => {
        this.history.set(data);
        this.historyLoading.set(false);
      },
      error: () => {
        this.historyLoading.set(false);
        this.historyError.set(true);
      }
    });
  }

  onRangeChange(rangeKey: string): void {
    this.selectedRange.set(rangeKey as WanRangeKey);
    this.loadHistory();
  }

  get chartSeries(): LineChartSeries[] {
    const data = this.history();
    if (!data) {
      return [];
    }
    return data.series.map((series) => ({
      name: series.interfaceName,
      color: SERIES_COLORS[series.interfaceName] ?? '#7d8aa3',
      points: series.points
    }));
  }

  colorFor(interfaceName: string): string {
    return SERIES_COLORS[interfaceName] ?? '#7d8aa3';
  }
}

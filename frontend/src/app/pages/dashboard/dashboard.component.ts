import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OverviewResponse } from '../../core/models';
import { SdwanApiService } from '../../core/sdwan-api.service';
import { DonutChartComponent, DonutSegment } from '../../shared/components/donut-chart/donut-chart.component';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../shared/components/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

const STATUS_COLORS = {
  healthy: '#2f9e58',
  degraded: '#e0a83f',
  down: '#d64545'
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    PageHeaderComponent,
    StatCardComponent,
    StatusBadgeComponent,
    DonutChartComponent,
    LoadingStateComponent,
    ErrorStateComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(SdwanApiService);

  protected readonly overview = signal<OverviewResponse | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly lastUpdated = signal('Just now');

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.api.getOverview().subscribe({
      next: (data) => {
        this.overview.set(data);
        this.loading.set(false);
        this.lastUpdated.set('Just now');
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      }
    });
  }

  get siteSegments(): DonutSegment[] {
    const data = this.overview();
    if (!data) {
      return [];
    }
    return [
      { label: 'Healthy', value: data.healthySites, color: STATUS_COLORS.healthy },
      { label: 'Degraded', value: data.degradedSites, color: STATUS_COLORS.degraded },
      { label: 'Down', value: data.downSites, color: STATUS_COLORS.down }
    ];
  }

  get deviceSegments(): DonutSegment[] {
    const data = this.overview();
    if (!data) {
      return [];
    }
    return [
      { label: 'Online', value: data.onlineDevices, color: STATUS_COLORS.healthy },
      { label: 'Offline', value: data.offlineDevices, color: STATUS_COLORS.down }
    ];
  }
}

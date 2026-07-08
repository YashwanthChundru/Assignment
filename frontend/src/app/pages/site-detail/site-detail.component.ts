import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { SiteDetailResponse } from '../../core/models';
import { SdwanApiService } from '../../core/sdwan-api.service';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../shared/components/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-site-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    PageHeaderComponent,
    StatCardComponent,
    StatusBadgeComponent,
    LoadingStateComponent,
    ErrorStateComponent
  ],
  templateUrl: './site-detail.component.html',
  styleUrls: ['./site-detail.component.css']
})
export class SiteDetailComponent implements OnInit, OnDestroy {
  private readonly api = inject(SdwanApiService);
  private readonly route = inject(ActivatedRoute);
  private paramSub?: Subscription;
  private currentSiteId = '';

  protected readonly site = signal<SiteDetailResponse | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly notFound = signal(false);
  protected readonly lastUpdated = signal('Just now');

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const siteId = params.get('siteId') ?? '';
      this.currentSiteId = siteId;
      this.load();
    });
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }

  load(): void {
    const siteId = this.currentSiteId;
    this.loading.set(true);
    this.error.set(false);
    this.notFound.set(false);
    this.api.getSite(siteId).subscribe({
      next: (data) => {
        this.site.set(data);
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
}

import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrganizationResponse } from '../../core/models';
import { SdwanApiService } from '../../core/sdwan-api.service';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { LoadingStateComponent } from '../../shared/components/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-organization',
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
  templateUrl: './organization.component.html',
  styleUrls: ['./organization.component.css']
})
export class OrganizationComponent implements OnInit {
  private readonly api = inject(SdwanApiService);

  protected readonly organization = signal<OrganizationResponse | null>(null);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly lastUpdated = signal('Just now');

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.api.getOrganization().subscribe({
      next: (data) => {
        this.organization.set(data);
        this.loading.set(false);
        this.lastUpdated.set('Just now');
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      }
    });
  }
}

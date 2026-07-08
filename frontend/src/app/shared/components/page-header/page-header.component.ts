import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Breadcrumb {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="page-header__crumbs-row">
        <nav class="page-header__crumbs">
          <ng-container *ngFor="let crumb of breadcrumbs; let last = last">
            <a *ngIf="crumb.link && !last" [routerLink]="crumb.link">{{ crumb.label }}</a>
            <span *ngIf="!crumb.link || last">{{ crumb.label }}</span>
            <span *ngIf="!last" class="page-header__sep">/</span>
          </ng-container>
        </nav>
        <span class="page-header__updated">Last updated: {{ lastUpdated }}</span>
      </div>
      <div class="page-header__title-row">
        <h1>{{ title }}</h1>
        <ng-content></ng-content>
      </div>
      <p *ngIf="subtitle" class="page-header__subtitle">{{ subtitle }}</p>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 1.5rem;
    }
    .page-header__crumbs-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .page-header__crumbs {
      font-size: 0.85rem;
      color: var(--muted);
      display: flex;
      gap: 0.4rem;
    }
    .page-header__crumbs a {
      color: #2b5fd9;
      font-weight: 500;
    }
    .page-header__sep {
      color: rgba(18, 31, 55, 0.35);
    }
    .page-header__updated {
      font-size: 0.82rem;
      color: var(--muted);
    }
    .page-header__title-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin-top: 0.4rem;
    }
    .page-header__title-row h1 {
      margin: 0;
      font-size: 1.9rem;
    }
    .page-header__subtitle {
      margin: 0.4rem 0 0;
      color: var(--muted);
    }
  `]
})
export class PageHeaderComponent {
  @Input() breadcrumbs: Breadcrumb[] = [];
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
  @Input() lastUpdated = 'Just now';
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, shareReplay, throwError } from 'rxjs';
import {
  DeviceDetailResponse,
  HealthResponse,
  OrganizationResponse,
  OverviewResponse,
  SiteDetailResponse,
  WanHistoryResponse,
  WanRangeKey
} from './models';

/**
 * Thin HTTP wrapper with a per-URL response cache so navigating back to an
 * already-visited route/time-range combination doesn't refire a network
 * request. Data is deterministic mock data for the lifetime of the backend
 * process, so caching is safe and avoids redundant refetches.
 */
@Injectable({ providedIn: 'root' })
export class SdwanApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api';
  private readonly cache = new Map<string, Observable<unknown>>();

  getHealth() {
    return this.http.get<HealthResponse>(`${this.baseUrl}/health`);
  }

  getOverview() {
    return this.cached<OverviewResponse>(`${this.baseUrl}/overview`);
  }

  getOrganization() {
    return this.cached<OrganizationResponse>(`${this.baseUrl}/organization`);
  }

  getSite(siteId: string) {
    return this.cached<SiteDetailResponse>(`${this.baseUrl}/sites/${encodeURIComponent(siteId)}`);
  }

  getDevice(deviceId: string) {
    return this.cached<DeviceDetailResponse>(`${this.baseUrl}/devices/${encodeURIComponent(deviceId)}`);
  }

  getWanHistory(deviceId: string, range: WanRangeKey) {
    const url = `${this.baseUrl}/devices/${encodeURIComponent(deviceId)}/wan-history?range=${range}`;
    return this.cached<WanHistoryResponse>(url);
  }

  private cached<T>(url: string): Observable<T> {
    let entry = this.cache.get(url) as Observable<T> | undefined;
    if (!entry) {
      entry = this.http.get<T>(url).pipe(
        catchError((error) => {
          this.cache.delete(url);
          return throwError(() => error);
        }),
        shareReplay({ bufferSize: 1, refCount: false })
      );
      this.cache.set(url, entry);
    }
    return entry;
  }
}

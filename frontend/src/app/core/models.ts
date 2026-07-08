export interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
}

export type SiteStatus = 'HEALTHY' | 'DEGRADED' | 'DOWN';
export type DeviceStatus = 'ONLINE' | 'OFFLINE';
export type PortStatus = 'UP' | 'DOWN';
export type WanRangeKey = '1h' | '6h' | '24h' | '7d';

export interface SiteSnapshot {
  id: string;
  name: string;
  status: SiteStatus;
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
}

export interface OverviewResponse {
  organizationName: string;
  totalSites: number;
  totalDevices: number;
  healthySites: number;
  degradedSites: number;
  downSites: number;
  onlineDevices: number;
  offlineDevices: number;
  sites: SiteSnapshot[];
}

export interface OrganizationResponse {
  id: string;
  name: string;
  totalSites: number;
  healthySites: number;
  degradedSites: number;
  downSites: number;
  totalDevices: number;
  sites: SiteSnapshot[];
}

export interface DeviceSummary {
  id: string;
  name: string;
  role: string;
  status: DeviceStatus;
  uptime: string;
  systemIp: string;
  model: string;
}

export interface SiteDetailResponse {
  id: string;
  name: string;
  status: SiteStatus;
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
  devices: DeviceSummary[];
}

export interface SiteRef {
  id: string;
  name: string;
}

export interface Port {
  name: string;
  ipAddress: string;
  status: PortStatus;
}

export interface DeviceDetailResponse {
  id: string;
  name: string;
  role: string;
  status: DeviceStatus;
  uptime: string;
  systemIp: string;
  model: string;
  site: SiteRef;
  wanPorts: Port[];
  lanPorts: Port[];
}

export interface WanPoint {
  timestamp: number;
  mbps: number;
}

export interface WanSeries {
  interfaceName: string;
  points: WanPoint[];
}

export interface WanSummary {
  interfaceName: string;
  currentMbps: number;
  averageMbps: number;
  peakMbps: number;
}

export interface WanHistoryResponse {
  deviceId: string;
  deviceName: string;
  range: WanRangeKey;
  resolution: string;
  series: WanSeries[];
  summary: WanSummary[];
}

export interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

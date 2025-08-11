import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Use relative base to stay same-origin in prod
const BASE = '/dashboard-backend/api';

export interface InfoResponse {
  appName: string; version: string; deployedAt: string; server: string;
}
export interface TimeResponse {
  isoDateTime: string; zoneId: string;
}
export interface NewsItem {
  title: string; source: string; url: string; publishedAt: string;
}
export interface StatsResponse {
  counters: Record<string, number>;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getInfo() { return this.http.get<InfoResponse>(`${BASE}/info`); }
  getTime() { return this.http.get<TimeResponse>(`${BASE}/time`); }
  getNews() { return this.http.get<NewsItem[]>(`${BASE}/news`); }
  getStats() { return this.http.get<StatsResponse>(`${BASE}/stats`); }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Observable } from 'rxjs';

/** Types returned by the backend */
export interface AppInfo {
  appName: string;
  version: string;
  deployedAt: string;
  server: string;
}

export interface ServerTime {
  isoDateTime: string;
  zoneId: string;
}

export interface Stats {
  counters: Record<string, number>;
}

export interface NewsItem {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = environment.apiUrl; // '/api' in dev (via proxy)

  constructor(private http: HttpClient) {}

  getInfo(): Observable<AppInfo> {
    return this.http.get<AppInfo>(`${this.base}/info`);
  }

  getTime(): Observable<ServerTime> {
    return this.http.get<ServerTime>(`${this.base}/time`);
  }

  getStats(): Observable<Stats> {
    return this.http.get<Stats>(`${this.base}/stats`);
  }

  getNews(): Observable<NewsItem[]> {
    return this.http.get<NewsItem[]>(`${this.base}/news`);
  }
}
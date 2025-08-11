import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, AppInfo, ServerTime, Stats, NewsItem } from './api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css', '../styles.css']
})
export class AppComponent implements OnInit {
  title = 'Public Data Dashboard';

  private api = inject(ApiService);

  loading = false;
  error: string | null = null;

  info: AppInfo | null = null;
  time: ServerTime | null = null;
  stats: Stats | null = null;
  news: NewsItem[] = [];

  ngOnInit(): void {
    this.refreshAll();
  }

  refreshAll(): void {
    this.error = null;
    this.loading = true;

    // Fetch in parallel
    this.api.getInfo().subscribe({
      next: (d) => (this.info = d),
      error: (e) => this.setError('Failed to load app info', e)
    });

    this.api.getTime().subscribe({
      next: (d) => (this.time = d),
      error: (e) => this.setError('Time error', e)
    });

    this.api.getStats().subscribe({
      next: (d) => (this.stats = d),
      error: (e) => this.setError('Failed to load stats', e)
    });

    this.api.getNews().subscribe({
      next: (d) => (this.news = d || []),
      error: (e) => this.setError('Failed to load news', e),
      complete: () => (this.loading = false)
    });
  }

  fetchTime(): void {
    this.api.getTime().subscribe({
      next: (d) => (this.time = d),
      error: (e) => this.setError('Time error', e)
    });
  }

  private setError(prefix: string, e: unknown): void {
    console.error(prefix, e);
    this.error = prefix;
    this.loading = false;
  }
}
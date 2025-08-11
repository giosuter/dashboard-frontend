import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, InfoResponse, TimeResponse, NewsItem, StatsResponse } from './api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Public Data Dashboard';

  info?: InfoResponse;
  time?: TimeResponse;
  news: NewsItem[] = [];
  stats?: StatsResponse;

  loading = false;
  error?: string;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.refreshAll();
    // optional: refresh time every 30s
    setInterval(() => this.fetchTime(), 30000);
  }

  refreshAll() {
    this.loading = true; this.error = undefined;
    Promise.all([
      this.api.getInfo().toPromise(),
      this.api.getTime().toPromise(),
      this.api.getNews().toPromise(),
      this.api.getStats().toPromise()
    ]).then(([info, time, news, stats]) => {
      this.info = info!;
      this.time = time!;
      this.news = news || [];
      this.stats = stats!;
    }).catch(err => {
      this.error = 'Failed to load data: ' + (err?.message || err);
    }).finally(() => this.loading = false);
  }

  fetchTime() {
    this.api.getTime().subscribe({
      next: t => this.time = t,
      error: err => this.error = 'Time error: ' + (err?.message || err)
    });
  }
}
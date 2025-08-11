import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = '/api/dashboard'; // adjust to your backend

  constructor(private http: HttpClient) {}

  getServerTime(): Observable<{ time: string }> {
    return this.http.get<{ time: string }>(`${this.apiUrl}/time`);
  }
}
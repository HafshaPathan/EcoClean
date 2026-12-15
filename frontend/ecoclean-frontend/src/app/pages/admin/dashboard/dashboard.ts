

import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Subscription, timer, switchMap, catchError, of } from 'rxjs';
import { DatePipe } from '@angular/common';
interface DashboardStats {
  totalUsers: number;
  totalCitizens: number;
  activeCollectors: number;
  pendingApplications: number;
  totalOrganizations: number;
  totalWasteReports: number;
  completedCollections: number;
  pendingCollections: number;
}

interface Application {
  _id: string;
  applicantName: string;
  email: string;
  role: string;
  submittedAt: string;
  status: string;
}

interface Activity {
  _id: string;
  message: string;
  createdAt: string;
}

interface DashboardResponse {
  stats: DashboardStats;
  applications: Application[];
  activities: Activity[];
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink,DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {
  private readonly apiUrl = 'http://localhost:5000/api/admin/dashboard';
  private dashboardSubscription?: Subscription;

  stats: DashboardStats | null = null;
  applications: Application[] = [];
  activities: Activity[] = [];

  isLoading = true;
  errorMessage = '';
  lastUpdated = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Fetch immediately, then refresh every 15 seconds.
    this.dashboardSubscription = timer(0, 15000)
      .pipe(
        switchMap(() =>
          this.http.get<DashboardResponse>(this.apiUrl).pipe(
            catchError(() => {
              this.errorMessage =
                'Unable to load dashboard data. Please check the backend connection.';
              this.isLoading = false;
              return of(null);
            })
          )
        )
      )
      .subscribe(response => {
        if (!response) return;

        this.stats = response.stats;
        this.applications = response.applications;
        this.activities = response.activities;

        this.errorMessage = '';
        this.isLoading = false;
        this.lastUpdated = new Date().toLocaleTimeString();
      });
  }

  ngOnDestroy(): void {
    this.dashboardSubscription?.unsubscribe();
  }
}

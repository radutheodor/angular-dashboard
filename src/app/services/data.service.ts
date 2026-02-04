import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, catchError, delay } from 'rxjs/operators';

export interface ApiData {
  labels: string[];
  values: number[];
  title?: string;
}

export interface DeploymentData {
  product: string;
  component: string;
  date: string; // ISO date string (YYYY-MM-DD)
  environment: 'DEV' | 'TEST' | 'UAT' | 'PROD';
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Define your API endpoints here
  private apiUrls = {
    sales: 'https://api.example.com/sales',
    users: 'https://api.example.com/users',
    traffic: 'https://api.example.com/traffic',
    deployments: 'https://api.example.com/deployments'
  };

  constructor(private http: HttpClient) { }

  // Fetch data from single API
  getSalesData(): Observable<ApiData> {
    return this.http.get<any>(this.apiUrls.sales).pipe(
        map(response => ({
          labels: response.map((item: any) => item.month),
          values: response.map((item: any) => item.amount),
          title: 'Monthly Sales'
        })),
        catchError(error => {
          console.error('Error fetching sales data:', error);
          // Fallback to mock data on error
          return this.getMockSalesData();
        })
    );
  }

  // Fetch data from multiple APIs simultaneously
  getAllData(): Observable<{
    sales: ApiData,
    users: ApiData,
    traffic: ApiData
  }> {
    return forkJoin({
      sales: this.getSalesData(),
      users: this.getUserData(),
      traffic: this.getTrafficData()
    });
  }

  getUserData(): Observable<ApiData> {
    return this.http.get<any>(this.apiUrls.users).pipe(
        map(response => ({
          labels: response.map((item: any) => item.category),
          values: response.map((item: any) => item.count),
          title: 'User Statistics'
        })),
        catchError(error => {
          console.error('Error fetching user data:', error);
          return this.getMockUserData();
        })
    );
  }

  getTrafficData(): Observable<ApiData> {
    return this.http.get<any>(this.apiUrls.traffic).pipe(
        map(response => ({
          labels: response.map((item: any) => item.source),
          values: response.map((item: any) => item.visits),
          title: 'Traffic Sources'
        })),
        catchError(error => {
          console.error('Error fetching traffic data:', error);
          return this.getMockTrafficData();
        })
    );
  }

  // Mock data methods for testing
  getMockSalesData(): Observable<ApiData> {
    const mockData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      values: [65, 59, 80, 81, 56, 55],
      title: 'Monthly Sales'
    };

    return of(mockData).pipe(delay(500));
  }

  getMockUserData(): Observable<ApiData> {
    const mockData = {
      labels: ['New Users', 'Returning', 'Premium', 'Free', 'Trial'],
      values: [300, 450, 200, 150, 100],
      title: 'User Distribution'
    };

    return of(mockData).pipe(delay(500));
  }

  getMockTrafficData(): Observable<ApiData> {
    const mockData = {
      labels: ['Direct', 'Search', 'Social', 'Referral', 'Email'],
      values: [120, 190, 80, 65, 45],
      title: 'Traffic Sources'
    };

    return of(mockData).pipe(delay(500));
  }

  // Deployment data methods
  getDeploymentData(): Observable<DeploymentData[]> {
    return this.http.get<DeploymentData[]>(this.apiUrls.deployments).pipe(
        catchError(error => {
          console.error('Error fetching deployment data:', error);
          return this.getMockDeploymentData();
        })
    );
  }

  getMockDeploymentData(): Observable<DeploymentData[]> {
    const today = new Date();
    const mockDeployments: DeploymentData[] = [
      // Product A - Component 1
      { product: 'Product A', component: 'Frontend', date: this.addDays(today, 2), environment: 'DEV' },
      { product: 'Product A', component: 'Frontend', date: this.addDays(today, 5), environment: 'TEST' },
      { product: 'Product A', component: 'Frontend', date: this.addDays(today, 10), environment: 'UAT' },
      { product: 'Product A', component: 'Frontend', date: this.addDays(today, 15), environment: 'PROD' },

      // Product A - Component 2
      { product: 'Product A', component: 'Backend API', date: this.addDays(today, 3), environment: 'DEV' },
      { product: 'Product A', component: 'Backend API', date: this.addDays(today, 7), environment: 'TEST' },
      { product: 'Product A', component: 'Backend API', date: this.addDays(today, 12), environment: 'UAT' },
      { product: 'Product A', component: 'Backend API', date: this.addDays(today, 18), environment: 'PROD' },

      // Product B - Component 1
      { product: 'Product B', component: 'Mobile App', date: this.addDays(today, 1), environment: 'DEV' },
      { product: 'Product B', component: 'Mobile App', date: this.addDays(today, 4), environment: 'TEST' },
      { product: 'Product B', component: 'Mobile App', date: this.addDays(today, 8), environment: 'UAT' },
      { product: 'Product B', component: 'Mobile App', date: this.addDays(today, 14), environment: 'PROD' },

      // Product B - Component 2
      { product: 'Product B', component: 'Analytics Service', date: this.addDays(today, 6), environment: 'DEV' },
      { product: 'Product B', component: 'Analytics Service', date: this.addDays(today, 9), environment: 'TEST' },
      { product: 'Product B', component: 'Analytics Service', date: this.addDays(today, 13), environment: 'PROD' },

      // Product C
      { product: 'Product C', component: 'Payment Gateway', date: this.addDays(today, 11), environment: 'DEV' },
      { product: 'Product C', component: 'Payment Gateway', date: this.addDays(today, 16), environment: 'TEST' },
      { product: 'Product C', component: 'Payment Gateway', date: this.addDays(today, 22), environment: 'UAT' },
      { product: 'Product C', component: 'Payment Gateway', date: this.addDays(today, 30), environment: 'PROD' },

      // Product C - Component 2
      { product: 'Product C', component: 'Notification Service', date: this.addDays(today, 20), environment: 'DEV' },
      { product: 'Product C', component: 'Notification Service', date: this.addDays(today, 25), environment: 'TEST' },
      { product: 'Product C', component: 'Notification Service', date: this.addDays(today, 35), environment: 'UAT' },
      { product: 'Product C', component: 'Notification Service', date: this.addDays(today, 45), environment: 'PROD' },
    ];

    return of(mockDeployments).pipe(delay(500));
  }

  private addDays(date: Date, days: number): string {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    const year = result.getFullYear();
    const month = String(result.getMonth() + 1).padStart(2, '0');
    const day = String(result.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
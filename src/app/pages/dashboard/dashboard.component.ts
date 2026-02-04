import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartDashboardComponent } from '../../components/chart-dashboard/chart-dashboard.component';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, ChartDashboardComponent],
    template: `
    <div class="page-container">
      <app-chart-dashboard></app-chart-dashboard>
    </div>
  `,
    styles: [`
    .page-container {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }
  `]
})
export class DashboardComponent {}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { DataService, ApiData } from '../../services/data.service';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-chart-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './chart-dashboard.component.html',
  styleUrls: ['./chart-dashboard.component.css']
})
export class ChartDashboardComponent implements OnInit {

  isLoading = true;
  error: string | null = null;

  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{
      label: 'Sales',
      data: [],
      backgroundColor: 'rgba(102, 126, 234, 0.6)',
      borderColor: 'rgba(102, 126, 234, 1)',
      borderWidth: 1
    }]
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      },
      title: {
        display: true,
        text: 'Sales Data'
      }
    }
  };

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [{
      label: 'Traffic',
      data: [],
      fill: true,
      tension: 0.4,
      backgroundColor: 'rgba(118, 75, 162, 0.2)',
      borderColor: 'rgba(118, 75, 162, 1)'
    }]
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  public pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)'
      ]
    }]
  };

  public pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right'
      }
    }
  };

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData(): void {
    this.isLoading = true;
    this.error = null;

    this.dataService.getAllData().subscribe({
      next: (data) => {
        this.barChartData.labels = data.sales.labels;
        this.barChartData.datasets[0].data = data.sales.values;

        this.lineChartData.labels = data.traffic.labels;
        this.lineChartData.datasets[0].data = data.traffic.values;

        this.pieChartData.labels = data.users.labels;
        this.pieChartData.datasets[0].data = data.users.values;

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading data:', err);
        this.error = 'Failed to load data. Please try again.';
        this.isLoading = false;
      }
    });
  }

  refreshData(): void {
    this.loadAllData();
  }
}
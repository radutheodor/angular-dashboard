import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, DeploymentData } from '../../services/data.service';

interface DateColumn {
    date: Date;
    displayDate: string;
    dayOfWeek: string;
}

interface DeploymentRow {
    product: string;
    component: string;
    deployments: Map<string, string>;
}

@Component({
    selector: 'app-deployment-table',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './deployment-table.component.html',
    styleUrls: ['./deployment-table.component.css']
})
export class DeploymentTableComponent implements OnInit {

    dateColumns: DateColumn[] = [];
    deploymentRows: DeploymentRow[] = [];
    filteredDeploymentRows: DeploymentRow[] = [];
    isLoading = true;
    error: string | null = null;

    selectedProduct: string = '';
    selectedComponent: string = '';
    selectedEnvironment: string = '';

    availableProducts: string[] = [];
    availableComponents: string[] = [];
    availableEnvironments: string[] = ['DEV', 'TEST', 'UAT', 'PROD'];

    legend = [
        { environment: 'DEV', color: 'white', label: 'Development' },
        { environment: 'TEST', color: 'gray', label: 'Test' },
        { environment: 'UAT', color: 'yellow', label: 'User Acceptance Testing' },
        { environment: 'PROD', color: 'green', label: 'Production' }
    ];

    constructor(private dataService: DataService) { }

    ngOnInit(): void {
        this.generateDateColumns();
        this.loadDeploymentData();
    }

    generateDateColumns(): void {
        const today = new Date();
        const daysToShow = 60;

        this.dateColumns = [];

        for (let i = 0; i < daysToShow; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);

            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

            this.dateColumns.push({
                date: date,
                displayDate: `${date.getDate()}/${date.getMonth() + 1}`,
                dayOfWeek: dayNames[date.getDay()]
            });
        }
    }

    loadDeploymentData(): void {
        this.isLoading = true;
        this.error = null;

        this.dataService.getDeploymentData().subscribe({
            next: (data) => {
                this.processDeploymentData(data);
                this.extractFilterOptions();
                this.applyFilters();
                this.isLoading = false;
            },
            error: (err) => {
                console.error('Error loading deployment data:', err);
                this.error = 'Failed to load deployment data. Please try again.';
                this.isLoading = false;
            }
        });
    }

    processDeploymentData(data: DeploymentData[]): void {
        const rowMap = new Map<string, DeploymentRow>();

        data.forEach(deployment => {
            const key = `${deployment.product}|${deployment.component}`;

            if (!rowMap.has(key)) {
                rowMap.set(key, {
                    product: deployment.product,
                    component: deployment.component,
                    deployments: new Map()
                });
            }

            const row = rowMap.get(key)!;
            const dateKey = this.formatDateKey(new Date(deployment.date));

            const envPriority: { [key: string]: number } = { 'DEV': 1, 'TEST': 2, 'UAT': 3, 'PROD': 4 };
            const existingEnv = row.deployments.get(dateKey);

            if (!existingEnv || envPriority[deployment.environment] > envPriority[existingEnv]) {
                row.deployments.set(dateKey, deployment.environment);
            }
        });

        this.deploymentRows = Array.from(rowMap.values()).sort((a, b) => {
            if (a.product !== b.product) {
                return a.product.localeCompare(b.product);
            }
            return a.component.localeCompare(b.component);
        });
    }

    extractFilterOptions(): void {
        this.availableProducts = [...new Set(this.deploymentRows.map(row => row.product))].sort();
        this.availableComponents = [...new Set(this.deploymentRows.map(row => row.component))].sort();
    }

    applyFilters(): void {
        this.filteredDeploymentRows = this.deploymentRows.filter(row => {
            if (this.selectedProduct && row.product !== this.selectedProduct) {
                return false;
            }

            if (this.selectedComponent && row.component !== this.selectedComponent) {
                return false;
            }

            if (this.selectedEnvironment) {
                const hasEnvironment = Array.from(row.deployments.values()).some(
                    env => env === this.selectedEnvironment
                );
                if (!hasEnvironment) {
                    return false;
                }
            }

            return true;
        });

        if (this.selectedProduct) {
            this.availableComponents = [...new Set(
                this.deploymentRows
                    .filter(row => row.product === this.selectedProduct)
                    .map(row => row.component)
            )].sort();

            if (this.selectedComponent && !this.availableComponents.includes(this.selectedComponent)) {
                this.selectedComponent = '';
            }
        } else {
            this.availableComponents = [...new Set(this.deploymentRows.map(row => row.component))].sort();
        }
    }

    onProductChange(): void {
        this.applyFilters();
    }

    onComponentChange(): void {
        this.applyFilters();
    }

    onEnvironmentChange(): void {
        this.applyFilters();
    }

    clearFilters(): void {
        this.selectedProduct = '';
        this.selectedComponent = '';
        this.selectedEnvironment = '';
        this.applyFilters();
    }

    formatDateKey(date: Date): string {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    getDeploymentForDate(row: DeploymentRow, dateColumn: DateColumn): string | null {
        const dateKey = this.formatDateKey(dateColumn.date);
        const environment = row.deployments.get(dateKey) || null;

        if (this.selectedEnvironment && environment !== this.selectedEnvironment) {
            return null;
        }

        return environment;
    }

    getCircleClass(environment: string | null): string {
        if (!environment) return '';
        return `circle-${environment.toLowerCase()}`;
    }

    refreshData(): void {
        this.loadDeploymentData();
    }

    isWeekend(dateColumn: DateColumn): boolean {
        const day = dateColumn.date.getDay();
        return day === 0 || day === 6;
    }

    get hasActiveFilters(): boolean {
        return !!(this.selectedProduct || this.selectedComponent || this.selectedEnvironment);
    }
}
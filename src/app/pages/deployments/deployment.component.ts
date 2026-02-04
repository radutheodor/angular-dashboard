import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeploymentTableComponent } from '../../components/deployment-table/deployment-table.component';

@Component({
    selector: 'app-deployments',
    standalone: true,
    imports: [CommonModule, DeploymentTableComponent],
    template: `
    <div class="page-container">
      <app-deployment-table></app-deployment-table>
    </div>
  `,
    styles: [`
    .page-container {
      padding: 20px;
    }
  `]
})
export class DeploymentsComponent {}
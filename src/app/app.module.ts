import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { provideCharts, withDefaultRegisterables, BaseChartDirective } from 'ng2-charts';

import { AppComponent } from './app.component';
import { ChartDashboardComponent } from './components/chart-dashboard/chart-dashboard.component';
import { DeploymentTableComponent } from './components/deployment-table/deployment-table.component';

@NgModule({
  declarations: [
    AppComponent,
    ChartDashboardComponent,
    DeploymentTableComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    BaseChartDirective
  ],
  providers: [
    provideCharts(withDefaultRegisterables())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
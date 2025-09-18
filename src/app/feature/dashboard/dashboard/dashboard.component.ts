import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { ChartOptions } from 'chart.js';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  private userDetails: any;
  public currentUserName: string = '';
  public totalCountofAdmin: number = 0;
  public totalCountofUser: number = 0;
  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: false,
  };

  public pieChartLabels = ['Admin', 'User'];
  public pieChartDatasets = [
    { data: [0, 0] }, 
  ];
  public pieChartLegend = true;
  public pieChartPlugins = [];

  constructor(private autheSerive: AuthService) {}

  ngOnInit(): void {
    this.totalCountofAdmin = this.autheSerive
      .getUsersList()
      .filter((x: any) => x.role == 'Admin').length;
    this.totalCountofUser = this.autheSerive
      .getUsersList()
      .filter((x: any) => x.role == 'User').length;

    this.pieChartDatasets[0].data = [
      this.totalCountofAdmin,
      this.totalCountofUser,
    ];
    this.userDetails = this.autheSerive.getUser();
    if (this.userDetails) {
      this.currentUserName =
        this.userDetails.firstName + ' ' + this.userDetails.lastName;
    }
  }
}

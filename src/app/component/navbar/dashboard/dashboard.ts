import { Component, inject } from '@angular/core';
import { AppStore } from '../../../store/app.store';
import { BarChartOptions, LineChartOptions, PieChartOptions } from '../../../interface/chartoption';
import { DataValue } from '../../../pipe/data.pipe';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LabelValue } from '../../../pipe/label.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
  protected store = inject(AppStore);
  lineChartOptions: Partial<LineChartOptions>;
  columnChartOptions: Partial<BarChartOptions>;
  donutChartOptions: Partial<PieChartOptions>;
  pieChartOptions: Partial<PieChartOptions>;

  constructor() {
    this.lineChartOptions = {
      chart: {
        height: 350,
        type: "line",
        zoom: {
          enabled: false
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: "straight"
      },
      /* title: {
        text: "Ticket Trends by Week",
        align: "left"
      }, */
      grid: {
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5
        }
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr"
        ]
      }
    };
    this.pieChartOptions = {
      chart: {
        height: 400,
        type: 'pie',
        events: { click(e, chart, options) {
          console.log(e)
          console.log(chart)
          console.log(options)
        },}
      },
      // colors:['#F44336', '#E91E63', '#9C27B0', '#10842e'],
      legend: {
        position: 'bottom',
        fontWeight: 300
      }
    };
    this.donutChartOptions = {
      chart: {
        height: 400,
        type: 'donut'
      },
      legend: {
        position: 'bottom',
        fontWeight: 300
      },
      tooltip: {
        enabled: true,
        y: {
            formatter: (value, { series, seriesIndex, dataPointIndex, w }) => {
              return value
            },
            title: {
                formatter: (serie) => `${serie.split(':')[0]}:`,
            },
        }
    },
    // dataLabels: {
    //   enabled: true,
    //   formatter: (value) => `${value} total`,
    //   offsetY: -20,
    //   style: {
    //     fontSize: '12px',
    //     colors: ['#304758']
    //   }
    // }
    };
    this.columnChartOptions = {
      chart: {
        height: 500,
        type: 'bar'
      },
      plotOptions: {
        bar: {
          dataLabels: {
            position: 'top'
          }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: (value) => `${value} total`,
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ['#304758', '#F44336', '#E91E63', '#9C27B0', '#10842e']
        }
      },
      xaxis: {
        categories: [
          'Jan',
          'Feb',
          'Mar',
          'Apr',
          'May',
          'Jun',
          'Jul',
          'Aug',
          'Sep',
          'Oct',
          'Nov',
          'Dec'
        ],
        position: 'top',
        labels: {
          offsetY: -18
        },
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        },
        crosshairs: {
          fill: {
            type: 'gradient',
            gradient: {
              colorFrom: '#D8E3F0',
              colorTo: '#BED1E6',
              stops: [0, 100],
              opacityFrom: 0.4,
              opacityTo: 0.5
            }
          }
        },
        tooltip: {
          enabled: true,
          offsetY: -35
        }
      },
      fill: {
        colors: ['#06A8E0', '#F44336', '#E91E63', '#9C27B0', '#10842e']
      },
      yaxis: {
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        },
        labels: {
          show: false,
          formatter: (val) => {
            return `${val} total`;
          }
        }
      },
      title: {
        text: 'Breakdown of tickets by status',
        floating: false,
        offsetY: 480,
        align: 'center',
        style: {
          color: '#444'
        }
      }
    };
  }

  ngOnInit() {
    this.store?.getAllTickets();
  }

}
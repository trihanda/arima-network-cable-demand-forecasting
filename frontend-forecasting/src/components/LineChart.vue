<template>
    <Line :data="chartData" :option="chartOptions"/>
</template>
  
<script>
  import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
  } from 'chart.js'
  import { Line } from 'vue-chartjs' 
  
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
)
  
  export default {
    name: 'App',
    components: {
      Line
    },
    props: {
    forecastedData: Array,
    historyData: Array,
  },

    data() { 
      return {
        chartData: {
        datasets: [
            {
              label: 'forecasted data',
              backgroundColor: '#ffffff',
              data: this.forecastedData,
              borderColor: [
                'rgb(255, 99, 132)',
                'rgb(255, 159, 64)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(54, 162, 235)',
                'rgb(153, 102, 255)',
                'rgb(201, 203, 207)'
              ],
            },
            {
              label: 'history data',
              backgroundColor: '#ffffff',
              data: this.historyData,
              borderColor: [
                'rgb(255, 99, 132)',
                'rgb(255, 159, 64)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(54, 162, 235)',
                'rgb(153, 102, 255)',
                'rgb(201, 203, 207)'
              ],
            }
        ]},
        chartOptions: {
        scales: {
          yAxes: [{
            ticks: {
              beginAtZero: true
            }
          }]
        }
      }
      }
    }
    }
</script>
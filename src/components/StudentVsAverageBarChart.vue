<template>
  <div style="width: 100%; max-width: 500px;">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default {
  name: 'StudentVsAverageBarChart',
  components: { Bar },
  props: {
    student: { type: Object, required: true },
    average: { type: Object, required: true }
  },
  computed: {
    chartData() {
      return {
        labels: ['San (h/noć)', 'Učenje (h/tj)', 'Stres (1-10)', 'Prisustvo (%)', 'Finalna ocjena'],
        datasets: [
          {
            label: 'Učenik',
            data: [
              this.student.Sleep_Hours_per_Night,
              this.student.Study_Hours_per_Week,
              this.student['Stress_Level (1-10)'],
              this.student['Attendance (%)'],
              this.student.Final_Score
            ],
            backgroundColor: '#57D0E6'
          },
          {
            label: 'Prosjek razreda',
            data: [
              this.average.avg_sleep,
              this.average.avg_study,
              this.average.avg_stress,
              this.average.avg_attendance,
              this.average.avg_final_score
            ],
            backgroundColor: '#FADC60'
          }
        ]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 10
            }
          }
        },
        plugins: {
          legend: { position: 'bottom' },
          title: {
            display: true,
            text: 'Učenik vs. prosjek razreda'
          }
        }
      }
    }
  }
}
</script>

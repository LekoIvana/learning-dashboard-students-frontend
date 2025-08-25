<template>
  <Doughnut :data="chartData" :options="chartOptions" />
</template>

<script>
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default {
  name: 'SleepVsStudyChart',
  props: ['sleepHours', 'studyHours'],
  computed: {
    chartData() {
      const dailyStudy = (this.studyHours || 0) / 7
      const dailySleep = this.sleepHours || 0
      const remaining = Math.max(24 - dailySleep - dailyStudy, 0)

      return {
        labels: ['San', 'Učenje', 'Ostalo'],
        datasets: [
          {
            data: [dailySleep, dailyStudy, remaining],
            backgroundColor: ['#3f51b5', '#4caf50', '#e0e0e0']
          }
        ]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    }
  },
  components: { Doughnut }
}
</script>

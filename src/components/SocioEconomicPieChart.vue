<template>
  <Pie :data="chartData" :options="chartOptions" />
</template>

<script>
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

export default {
  name: 'SocioEconomicPieChart',
  props: ['education', 'income', 'internet', 'activities'],
  computed: {
    chartData() {
      return {
        labels: ['Obrazovanje roditelja', 'Prihod obitelji', 'Internet doma', 'Izvannastavne aktivnosti'],
        datasets: [
          {
            data: [1, 1, this.internet === 'Yes' ? 1 : 0, this.activities === 'Yes' ? 1 : 0],
            backgroundColor: ['#3f51b5', '#ff9800', '#4caf50', '#9c27b0']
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
  components: { Pie }
}
</script>

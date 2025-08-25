<template>
  <div>
    <v-card class="pa-4" height="884px" style="cursor: pointer;" @click="fullscreen = true">
      <div class="text-center mb-2">
        <v-icon color="#58B78C" class="mr-1">mdi-check-circle</v-icon>
        <v-icon color="#E53935">mdi-close-circle</v-icon>
      </div>
      <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">
        Prolaznost po odjelima
      </h4>
      <div class="chart-container">
        <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
      </div>
    </v-card>

    <v-dialog v-model="fullscreen" fullscreen>
      <v-card>
        <v-toolbar flat dense class="gradient-header">
          <v-toolbar-title>Prolaznost po odjelima</v-toolbar-title>
          <v-spacer />
          <v-btn icon @click="fullscreen = false" color="white">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>

        <v-card-text>
          <div class="fullscreen-chart">
            <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default {
  name: 'PassFailPerDepartmentChart',
  components: { Bar },
  data() {
    return {
      fullscreen: false,
      chartData: null
    }
  },
  computed: {
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: {
            stacked: true,
            title: { display: true, text: 'Broj učenika' }
          },
          y: {
            stacked: true,
            title: { display: true, text: 'Odjel' }
          }
        },
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label(context) {
                const label = context.dataset.label === 'Prošli' ? '✓ Prošli' : '✗ Pali'
                return `${label}: ${context.parsed.x}`
              }
            }
          }
        }
      }
    }
  },
  async mounted() {
    try {
      const res = await fetch('http://localhost:8000/api/stats/passfail-per-department')
      const data = await res.json()

      const labels = data.map(entry => entry.Department)
      const prosli = data.map(entry => entry.prosli)
      const pali = data.map(entry => entry.pali)

      this.chartData = {
        labels,
        datasets: [
          {
            label: 'Prošli',
            data: prosli,
            backgroundColor: '#58B78C',
            borderRadius: 8 
          },
          {
            label: 'Pali',
            data: pali,
            backgroundColor: '#E53935',
            borderRadius: 8 
          }
        ]
      }
    } catch (err) {
      console.error('Greška pri dohvaćanju podataka za department graf:', err)
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 100%;
  width: 100%;
  max-height: 700px;
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fullscreen-chart {
  height: 85vh;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gradient-header {
  background: linear-gradient(to right, #FADC60, #F8C15C);
  color: white;
}
</style>

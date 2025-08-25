<template>
  <div>
   
    <v-card class="pa-4" height="420px" style="cursor: pointer;" @click="fullscreen = true">
      <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">Usporedba ocjena po spolu</h4>
      <div class="chart-container">
        <Line v-if="chartData" :data="chartData" :options="chartOptions" />
      </div>
    </v-card>

   
    <v-dialog v-model="fullscreen" fullscreen>
      <v-card>
        <v-toolbar flat dense class="gradient-header">
          <v-toolbar-title>Usporedba ocjena po spolu</v-toolbar-title>
          <v-spacer />
          <v-btn icon @click="fullscreen = false" color="white">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>

        <v-card-text>
          <div class="fullscreen-chart">
            <Line v-if="chartData" :data="chartData" :options="chartOptions" />
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(
  Title, Tooltip, Legend,
  LineElement, PointElement,
  CategoryScale, LinearScale,
  ChartDataLabels
)

export default {
  name: 'GenderCategoryLineChart',
  components: { Line },
  data() {
    return {
      fullscreen: false,
      chartData: null,
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            bottom: 30
          }
        },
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
          legend: {
            position: 'bottom'
          },
          datalabels: {
            anchor: 'end',
            align: 'top',
            font: {
              weight: 'bold'
            },
            formatter: (value) => value.toFixed(1)
          },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.raw}`
            }
          }
        }
      }
    }
  },
  async mounted() {
    try {
      const res = await fetch('http://localhost:8000/api/stats/score-by-category-gender')
      const data = await res.json()

      const labels = [
        'Zadaće',
        'Kvizovi',
        'Projekti',
        'Sudjelovanje',
        'Kolokvij',
        'Završni ispit'
      ]

      this.chartData = {
        labels,
        datasets: [
          {
            label: 'Muški',
            data: data.male,
            borderColor: '#57D0E6',
            backgroundColor: '#57D0E6',
            fill: false,
            tension: 0.3,
            pointRadius: 4
          },
          {
            label: 'Ženski',
            data: data.female,
            borderColor: '#E34B4C',
            backgroundColor: '#E34B4C',
            fill: false,
            tension: 0.3,
            pointRadius: 4
          }
        ]
      }
    } catch (err) {
      console.error('Greška pri dohvaćanju podataka za linijski graf:', err)
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 100%;
  width: 100%;
  padding-bottom: 20px;
}

.fullscreen-chart {
  height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
}

.gradient-header {
  background: linear-gradient(to right, #FADC60, #F8C15C);
  color: white;
}
</style>

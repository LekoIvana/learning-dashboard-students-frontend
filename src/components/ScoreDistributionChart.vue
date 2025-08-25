<template>
  <div>
    
    <v-card class="pa-4" style="height: 400px; cursor: pointer;" @click="fullscreen = true">
      <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">Distribucija rezultata</h4>
      <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
    </v-card>

    
    <v-dialog v-model="fullscreen" fullscreen>
      <v-card>
        
        <v-toolbar flat dense class="gradient-header">
          <v-toolbar-title>Distribucija rezultata</v-toolbar-title>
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
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ChartDataLabels)

export default {
  name: 'ScoreDistributionChart',
  components: {
    Bar
  },
  data() {
    return {
      fullscreen: false,
      chartData: null,
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: {
            bottom: 30,
            top: 10
          }
        },
        plugins: {
          legend: {
            display: false
          },
          datalabels: {
            anchor: 'end',
            align: 'end',
            font: {
              weight: 'bold'
            },
            formatter: (value) => value,
            color: '#111'
          }
        },
        scales: {
          x: {
            ticks: {
              maxRotation: 30,
              minRotation: 30,
              autoSkip: false
            }
          },
          y: {
            beginAtZero: true
          }
        }
      }
    }
  },
  async mounted() {
    try {
      const response = await fetch('http://localhost:8000/api/stats/score-distribution')
      const json = await response.json()
      const { labels, data } = json

      const topIndices = [...data]
        .map((value, idx) => ({ value, idx }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 4)
        .map(obj => obj.idx)

      const customColors = ['#FADC60', '#E34B4C', '#57D0E6', '#58B78C']
      const backgroundColors = data.map((_, idx) =>
        topIndices.includes(idx)
          ? customColors[topIndices.indexOf(idx)]
          : '#e0e0e0'
      )

      this.chartData = {
        labels,
        datasets: [
          {
            label: 'Broj učenika',
            data,
            backgroundColor: backgroundColors,
            borderRadius: 6
          }
        ]
      }
    } catch (err) {
      console.error('Greška kod dohvaćanja grafa:', err)
    }
  }
}
</script>

<style scoped>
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

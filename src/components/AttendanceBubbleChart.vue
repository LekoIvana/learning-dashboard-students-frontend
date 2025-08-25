<template>
  <div>
   
    <v-card class="pa-4" height="420px" style="cursor: pointer;" @click="fullscreen = true">
      <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">
        Bubble grafikon: prisutnost, prosječna ukupna ocjena i broj učenika
      </h4>
      <div class="chart-container">
        <Bubble v-if="bubbleChartData" :data="bubbleChartData" :options="bubbleChartOptions" />
      </div>
    </v-card>


    <v-dialog v-model="fullscreen" fullscreen>
      <v-card>
       
        <v-toolbar flat dense class="gradient-header">
          <v-toolbar-title>Bubble grafikon: prisutnost, prosječna ukupna ocjena i broj učenika</v-toolbar-title>
          <v-spacer />
          <v-btn icon @click="fullscreen = false" color="white">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-toolbar>
        <v-card-text>
          <div class="fullscreen-chart">
            <Bubble v-if="bubbleChartData" :data="bubbleChartData" :options="fullscreenOptions" />
          </div>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { Bubble } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LinearScale,
  CategoryScale
} from 'chart.js'

ChartJS.register(
  Title, Tooltip, Legend,
  PointElement, LinearScale, CategoryScale
)

export default {
  name: 'AttendanceBubbleChart',
  components: { Bubble },
  data() {
    return {
      fullscreen: false,
      bubbleChartData: null,
      colorPalette: ['#FADC60', '#E34B4C', '#57D0E6', '#58B78C']
    }
  },
  computed: {
    bubbleChartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            title: { display: true, text: 'Prisutnost (%)' },
            min: 40, max: 110, stepSize: 10,
            grid: { color: '#eee' }
          },
          y: {
            title: { display: true, text: 'Prosječna ukupna ocjena (Total_Score)' },
            min: 50, max: 90, stepSize: 5,
            grid: { color: '#eee' }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#fff',
            borderColor: '#FADC60',
            borderWidth: 2,
            titleColor: '#333',
            bodyColor: '#333',
            titleFont: { weight: 'bold', size: 15 },
            bodyFont: { weight: 'normal', size: 14 },
            displayColors: false,
            padding: 10,
            callbacks: {
              label: ctx => {
                const { x, y, count } = ctx.raw
                return [
                  `Prisutnost: ${x}%`,
                  `Prosj. ocjena: ${y}`,
                  `Broj učenika: ${count}`
                ]
              }
            }
          }
        }
      }
    },

    fullscreenOptions() {
      return {
        ...this.bubbleChartOptions,
        scales: {
          ...this.bubbleChartOptions.scales,
          x: {
            ...this.bubbleChartOptions.scales.x,
            min: 40,
            max: 110
          },
          y: {
            ...this.bubbleChartOptions.scales.y,
            min: 50,
            max: 90
          }
        }
      }
    }
  },
  async mounted() {
    try {
      const res = await fetch('http://localhost:8000/api/stats/attendance-grade-bubble')
      const data = await res.json()
      const bubbleColors = data.map((_, i) => this.colorPalette[i % this.colorPalette.length])
      this.bubbleChartData = {
        datasets: [{
          label: 'Prisutnost i prosječna ocjena',
          data: data.map((item) => ({
            x: item.x,
            y: Math.round(item.y * 10) / 10,
            r: Math.sqrt(item.r) * 2.5,
            count: item.r
          })),
          backgroundColor: bubbleColors.map(c => c + '88'),
          borderColor: bubbleColors,
          borderWidth: 3,
          hoverBorderWidth: 4
        }]
      }
    } catch (err) {
      console.error('Greška pri dohvaćanju podataka za bubble graf:', err)
    }
  }
}
</script>

<style scoped>
.chart-container {
  height: 100%;
  width: 100%;
  min-height: 320px;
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

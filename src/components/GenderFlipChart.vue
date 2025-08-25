<template>
  <div class="flip-card" @mouseenter="flipped = true" @mouseleave="flipped = false">
    <div class="flip-card-inner" :class="{ flipped: flipped }">
      
      <v-card class="flip-card-front pa-4" height="400px">
        <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">Spolna distribucija</h4>
        <div class="chart-container">
          <Doughnut v-if="chartData" :data="chartData" :options="chartOptions" />
        </div>
      </v-card>

      
      <v-card class="flip-card-back pa-4" height="400px">
        <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">Broj učenika po spolu</h4>
        <div class="chart-container">
          <Bar v-if="chartData" :data="barChartData" :options="barChartOptions" />
        </div>
      </v-card>
    </div>
  </div>
</template>

<script>
import { Doughnut, Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'

ChartJS.register(
  Title, Tooltip, Legend,
  ArcElement, BarElement,
  CategoryScale, LinearScale
)

export default {
  name: 'GenderFlipChart',
  components: { Doughnut, Bar },
  data() {
    return {
      flipped: false,
      chartData: null
    }
  },
  computed: {
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    },
    barChartData() {
      return {
        labels: ['Muški', 'Ženski'],
        datasets: [{
          label: 'Broj učenika',
          data: this.chartData?.datasets[0].data || [],
          backgroundColor: ['#57D0E6', '#E34B4C'],
          borderRadius: 6
        }]
      }
    },
    barChartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true }
        },
        plugins: {
          legend: { display: false }
        }
      }
    }
  },
  async mounted() {
    try {
      const res = await fetch('http://localhost:8000/api/stats/gender-distribution')
      const data = await res.json()

      this.chartData = {
        labels: ['Muški', 'Ženski'],
        datasets: [{
          label: 'Spol',
          data: [data.male, data.female],
          backgroundColor: ['#57D0E6', '#E34B4C']
        }]
      }
    } catch (err) {
      console.error('Greška pri dohvaćanju podataka:', err)
    }
  }
}
</script>

<style scoped>
.flip-card {
  perspective: 1000px;
  height: 400px;
}
.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}
.flip-card-inner.flipped {
  transform: rotateY(180deg);
}
.flip-card-front, .flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}
.flip-card-back {
  transform: rotateY(180deg);
}
.chart-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

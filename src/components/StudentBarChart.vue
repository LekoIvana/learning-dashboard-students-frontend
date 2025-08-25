<template>
  <div class="bar-container">
    <div class="bar-header">
      <h4 class="text-subtitle-2 font-weight-bold mb-2 text-center">
        Ocjene po kategorijama
      </h4>
    </div>
    <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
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

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default {
  name: 'StudentBarChart',
  components: { Bar },
  props: {
    student: Object
  },
  computed: {
    chartData() {
      if (!this.student || !this.student.Assignments_Avg) return null
      return {
        labels: ['Zadaće', 'Kvizovi', 'Projekti', 'Sudjel.', 'Kolokvij', 'Završni'],
        datasets: [
          {
            label: 'Bodovi',
            backgroundColor: [
              '#FADC60', 
              '#E34B4C', 
              '#57D0E6', 
              '#58B78C', 
              '#FADC60', 
              '#E34B4C'  
            ],
            data: [
              this.student.Assignments_Avg,
              this.student.Quizzes_Avg,
              this.student.Projects_Score,
              this.student.Participation_Score,
              this.student.Midterm_Score,
              this.student.Final_Score
            ],
            borderRadius: 6
          }
        ]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        },
        layout: {
          padding: {
            bottom: 35 
          }
        }
      }
    }
  }
}
</script>

<style scoped>
.bar-container {
  width: 100%;
  max-width: 650px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.bar-header {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-bottom: 12px;
}
</style>

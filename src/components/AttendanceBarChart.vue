<template>
  <div style="height: 180px;" v-if="chartData">
    <Bar :data="chartData" :options="chartOptions" />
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
  name: 'AttendanceBarChart',
  components: { Bar },
  props: {
    dataset: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      chartData: null,
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#fff',
            titleColor: '#000',
            bodyColor: '#444',
            borderColor: '#ccc',
            borderWidth: 1
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            suggestedMin: 0,
            suggestedMax: 100,
            grid: { color: '#eee' },
            ticks: { stepSize: 10, color: '#666' }
          },
          x: {
            ticks: {
              color: '#333',
              font: { size: 11 }
            },
            grid: { display: false }
          }
        }
      }
    }
  },
  watch: {
    dataset: {
      handler(newData) {
        if (!newData || !newData.length) return

        
        const order = ["<60%", "60–75%", "75–90%", "90–100%"]
        const sorted = [...newData].sort(
          (a, b) => order.indexOf(a.attendance_group) - order.indexOf(b.attendance_group)
        )

        
        this.chartData = {
          labels: sorted.map(item => item.attendance_group),
          datasets: [
            {
              label: 'Prosj. ocjena',
              data: sorted.map(item => item.Total_Score),
              backgroundColor: ['#FADC60', '#E34B4C', '#57D0E6', '#58B78C'],
              borderRadius: 10,
              barThickness: 28
            }
          ]
        }
      },
      immediate: true
    }
  }
}
</script>

<template>
  <div class="pie-container">
    <div class="pie-header">
      <div class="popover-info-wrapper" @mouseleave="showInfo = false">
        <v-icon
          color="info"
          size="22"
          class="mr-2 cursor-pointer align-self-center"
          @mouseenter="showInfo = true"
          @mouseleave="showInfo = false"
          @click="showInfo = !showInfo"
        >
          mdi-information
        </v-icon>
        <div
          v-if="showInfo"
          class="info-popover-content"
          @mouseenter="showInfo = true"
          @mouseleave="showInfo = false"
        >
          <div class="tooltip-title">Što prikazuje ovaj graf?</div>
          <div class="tooltip-desc">
            Pie graf prikazuje balans između sna, učenja, stresa, prisustva i ocjene.
            <br>
            Segmenti su prikazani kao postotci:
            <ul>
              <li><span class="tt-san">San</span>: (sati/10) × 100</li>
              <li><span class="tt-ucenje">Učenje</span>: (sati tjedno/30) × 100</li>
              <li><span class="tt-stres">Stres</span>: (stres × 10)</li>
              <li><span class="tt-prisustvo">Prisustvo</span>: postotak</li>
              <li><span class="tt-ocjena">Ocjena</span>: bodovni rezultat ili postotak (0–100)</li>

            </ul>
            <div class="example-row mt-2">
              <span class="example-label">Primjer:</span> 8h sna, 10h učenja, stres 7/10, prisustvo 90%, ocjena 71
              <br>
              San=80%, Učenje=33%, Stres=70%, Prisustvo=90%, Ocjena=71%
            </div>

          </div>
        </div>
      </div>
      <h4 class="pie-title text-subtitle-2 font-weight-bold mb-2 text-center">
        Učenikov balans: San, stres, učenje...
      </h4>
    </div>
    <Pie :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels)

export default {
  name: 'StudentBalancePieChart',
  components: { Pie },
  props: {
    sleep: Number,
    study: Number,
    stress: Number,
    attendance: Number,
    score: Number
  },
  data() {
    return { showInfo: false }
  },
  computed: {
    chartData() {
      return {
        labels: ['San', 'Učenje', 'Stres', 'Prisustvo', 'Ocjena'],
        datasets: [
          {
            data: [
              Math.min((this.sleep / 10) * 100, 100),
              Math.min((this.study / 30) * 100, 100),
              Math.min(this.stress * 10, 100),
              Math.min(this.attendance, 100),
              Math.min(this.score, 100)
            ],
            backgroundColor: ['#A9D3F2', '#58B78C', '#E34B4C', '#FADC60', '#57D0E6']
          }
        ]
      }
    },
    chartOptions() {
      return {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.label}: ${(ctx.raw).toFixed(2)}%`
            }
          },
          datalabels: {
            color: '#222',
            font: { weight: 'bold', size: 13 },
            formatter: (value) => value.toFixed(2) + '%'
          },
          title: { display: false }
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
.pie-container {
  width: 100%;
  max-width: 650px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pie-header {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  margin-bottom: 12px;
  position: relative;
}
.pie-title {
  margin: 0;
  flex: 1;
}

.popover-info-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.info-popover-content {
  position: absolute;
  top: 32px;
  left: 0;
  min-width: 250px;
  background: #fff;
  color: #353535;
  border-radius: 14px;
  padding: 16px 18px 12px 18px;
  box-shadow: 0 4px 24px 0 #3e7cb925;
  border: 1.5px solid #e3e6ea;
  font-size: 1em;
  line-height: 1.6;
  z-index: 50;
}
.tooltip-title {
  font-weight: 700;
  margin-bottom: 6px;
  font-size: 1.09em;
}
.tooltip-desc {
  font-size: 0.98em;
}
.info-popover-content ul {
  margin: 10px 0 6px 18px;
  padding: 0;
}
.info-popover-content {
  position: absolute;
  top: 32px;
  left: 0;
  min-width: 340px;
  max-width: 400px;
  background: #fff;
  color: #353535;
  border-radius: 14px;
  padding: 18px 24px 14px 24px;
  box-shadow: 0 4px 24px 0 #3e7cb925;
  border: 1.5px solid #e3e6ea;
  font-size: 1em;
  line-height: 1.6;
  z-index: 50;
  word-break: break-word;
}

.tt-san { color: #2176ae; font-weight: 500; }
.tt-ucenje { color: #3e986c; font-weight: 500; }
.tt-stres { color: #e34b4c; font-weight: 500; }
.tt-prisustvo { color: #ceb600; font-weight: 500; }
.tt-ocjena { color: #57d0e6; font-weight: 500; }
.example-row {
  margin-top: 10px;
  font-size: 0.97em;
  background: #f6f9fb;
  border-radius: 8px;
  padding: 7px 10px;
  font-style: italic;
  color: #49586d;
  border-left: 2px solid #e0eaf4;
}
.example-label {
  font-weight: 500;
  color: #7c8da0;
}
</style>

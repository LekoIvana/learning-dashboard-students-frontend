<template>
  <v-container fluid>
    
    <v-row>
      <v-col cols="12" class="text-center">
        <h1 class="title-highlight">Vizualizacija podataka o učenicima</h1>
      </v-col>
    </v-row>

    <v-row class="my-4" align="stretch">
      <v-col cols="12" md="8">
        <h3 class="text-subtitle-1 font-weight-medium mb-2">Distribucija rezultata po rasponima</h3>
        <ScoreDistributionChart />
      </v-col>

      <v-col cols="12" md="4">
        <h3 class="text-subtitle-1 font-weight-medium mb-2">Spolna distribucija učenika</h3>
        <GenderPieChart />
      </v-col>
    </v-row>

    <v-row class="my-4" align="stretch">
      <v-col cols="12" md="7">
        <v-row dense>
          <v-col cols="12">
            <h3 class="text-subtitle-1 font-weight-medium mb-2">Usporedba ocjena po spolu</h3>
            <GenderCategoryLineChart />
          </v-col>

          
        <v-col cols="12">
          <h3 class="text-subtitle-1 font-weight-medium mb-2">
            Odnos prisutnosti i ukupne ocjene učenika (Bubble graf)
          </h3>
          <AttendanceBubbleChart />
        </v-col>

        </v-row>
      </v-col>

      
      <v-col cols="12" md="5">
        <h3 class="text-subtitle-1 font-weight-medium mb-2">Prolaznost učenika po odjelima</h3>
        <PassFailPerGradeChart />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import ScoreDistributionChart from '@/components/ScoreDistributionChart.vue'
import GenderPieChart from '@/components/GenderPieChart.vue'
import GenderCategoryLineChart from '@/components/GenderCategoryLineChart.vue'
import AttendanceBubbleChart from '@/components/AttendanceBubbleChart.vue'
import PassFailPerGradeChart from '@/components/PassFailPerGradeChart.vue'

</script>

<style scoped>
.title-highlight {
  font-size: 3rem;
  font-weight: 900;
  color: #FADC60;
  text-align: center;
  margin: 20px 0;
  text-shadow:
    1px 1px 2px white,
    0 0 10px #fff,
    0 0 20px #FADC60,
    1px 2px 3px rgba(0, 0, 0, 0.3);
}

.v-card {
  box-sizing: border-box;
}
</style>

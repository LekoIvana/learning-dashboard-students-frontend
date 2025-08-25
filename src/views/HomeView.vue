<template>
  <v-container fluid class="pa-4">
          
          <v-row class="mb-6" align="center" justify="space-around">
  
        <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
          <v-img src="/people.png" width="50" height="50" contain />
        </div>
        <div class="text-subtitle-1 font-weight-bold mt-1">Ukupno</div>
        <div class="text-h5 font-weight-bold">{{ summary.total_students }}</div>
      </v-col>


  
        <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
          <v-img src="/bar-graph.png" contain width="50" height="50" class="mb-1" />
        </div>
          
          <div class="text-subtitle-1 font-weight-bold mt-1">Prosječna ocjena</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_total_score }}</div>
        </v-col>

  
      <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
        <v-img src="/analytics (1).png" contain width="100" height="100" class="mb-1" />
      </div>
        
        <div class="text-subtitle-1 font-weight-bold mt-1">Postotak učenika koji nisu položili</div>
        <div class="text-h5 font-weight-bold">{{ summary.fail_rate }}%</div>
      </v-col>
</v-row>


          
          <v-row dense class="mb-6" align="stretch">
 
  <v-col cols="12" md="8">
    <v-row dense>
      
      <v-col cols="12" md="6">
        <v-card class="pa-4" elevation="1">
          <v-row align="center" justify="space-between">
            <v-col>
              <div class="text-caption">Muškarci</div>
              <div class="text-h5 font-weight-bold">{{ genderStats.male }} učenika</div>
              <div class="text-subtitle-2">{{ genderStats.male_percent }}%</div>
            </v-col>
            <v-col class="d-flex justify-end">
              <v-img src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png" width="60" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>

      
      <v-col cols="12" md="6">
        <v-card class="pa-4" elevation="1">
          <v-row align="center" justify="space-between">
            <v-col>
              <div class="text-caption">Žene</div>
              <div class="text-h5 font-weight-bold">{{ genderStats.female }} učenica</div>
              <div class="text-subtitle-2">{{ genderStats.female_percent }}%</div>
            </v-col>
            <v-col class="d-flex justify-end">
              <v-img src="https://cdn-icons-png.flaticon.com/512/4140/4140047.png" width="60" />
            </v-col>
          </v-row>
        </v-card>
      </v-col>

      
      <v-col cols="12">
        <v-card class="pa-4" elevation="1" style="height: 260px">
        <h4 class="text-subtitle-2 font-weight-bold mb-2">Pregled aktivnosti</h4>
    
    
        <AttendanceBarChart v-if="attendanceData.length" :dataset="attendanceData" />


        </v-card>
      </v-col>

    </v-row>
  </v-col>

  
          <v-col cols="12" md="4">
            <div style="height: 100%; min-height: 100%; max-height: 380px;">
              <StudentsAverageScore :students="topStudents" style="height: 100%;" />
            </div>
          </v-col>
    </v-row>
    
<v-row class="mb-6" align="stretch" dense>
  
  <v-col cols="12" md="6">
    <v-card class="pa-4" elevation="1">
      <v-row align="center">
        <v-col class="d-flex align-center" cols="auto">
          <v-img src="/enough-sleep.png" width="36" height="36" class="mr-2" />
        </v-col>
        <v-col>
          <div class="text-subtitle-2">Prosječni sati sna</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_sleep }} h/noć</div>
        </v-col>
      </v-row>
    </v-card>
  </v-col>

  
  <v-col cols="12" md="6">
    <v-card class="pa-4" elevation="1">
      <v-row align="center">
        <v-col class="d-flex align-center" cols="auto">
          <v-img src="/study.png" width="36" height="36" class="mr-2" />
        </v-col>
        <v-col>
          <div class="text-subtitle-2">Prosječno sati učenja</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_study }} h/tjedno</div>
        </v-col>
      </v-row>
    </v-card>
  </v-col>
</v-row>


<v-row class="mb-6" align="stretch" dense>
  
  <v-col cols="12" md="6">
    <v-card class="pa-4" elevation="1">
      <v-row align="center">
        <v-col class="d-flex align-center" cols="auto">
          <v-img src="/overthinking.png" width="36" height="36" class="mr-2" />
        </v-col>
        <v-col>
          <div class="text-subtitle-2">Prosječna razina stresa</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_stress }}/10</div>
        </v-col>
      </v-row>
    </v-card>
  </v-col>

  
  <v-col cols="12" md="6">
    <v-card class="pa-4" elevation="1">
      <v-row align="center">
        <v-col class="d-flex align-center" cols="auto">
          <v-img src="/roll-call.png" width="36" height="36" class="mr-2" />
        </v-col>
        <v-col>
          <div class="text-subtitle-2">Prosječna prisutnost</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_attendance }}%</div>
        </v-col>
      </v-row>
    </v-card>
  </v-col>
</v-row>
<v-row class="mt-4">
  <v-col cols="12">
    <InfoCarousel />
  </v-col>
</v-row>

  </v-container>
</template>

<script>
import AttendanceBarChart from '@/components/AttendanceBarChart.vue'
import StudentsAverageScore from '@/components/StudentsAverageScore.vue'
import InfoCarousel from '@/components/InfoCarousel.vue'

export default {
  name: 'HomeView',
  components: {
    AttendanceBarChart,
    StudentsAverageScore,
    InfoCarousel
  },
  data() {
    return {
      summary: {
        total_students: 0,
        avg_final_score: 0,
        fail_rate: 0
      },
      genderStats: {
        male: 0,
        female: 0,
        male_percent: 0,
        female_percent: 0
      },
      attendanceData: [],
      topStudents: []
    }
  },
  methods: {
    fetchSummary() {
      fetch('http://127.0.0.1:8000/api/stats/summary')
        .then(res => res.json())
        .then(data => {
          this.summary = data
        })
        .catch(err => {
          console.error("Greška kod dohvaćanja summary statistike:", err)
        })
    },
    fetchGenderStats() {
      fetch('http://127.0.0.1:8000/api/stats/gender-distribution')
        .then(res => res.json())
        .then(data => {
          this.genderStats = data
        })
        .catch(err => {
          console.error("Greška kod dohvaćanja statistike spola:", err)
        })
    },
    fetchAttendanceStats() {
      fetch('http://127.0.0.1:8000/api/stats/attendance-score')
        .then(res => res.json())
        .then(data => {
          this.attendanceData = data
        })
        .catch(err => {
          console.error("Greška kod dohvaćanja attendance podataka:", err)
        })
    },
    fetchTopStudents() {
      fetch('http://127.0.0.1:8000/api/students/top')
        .then(res => res.json())
        .then(data => {
          this.topStudents = data
        })
        .catch(err => {
          console.error("Greška kod dohvaćanja top studenata:", err)
        })
    }
  },
  mounted() {
    this.fetchSummary()
    this.fetchGenderStats()
    this.fetchAttendanceStats()
    this.fetchTopStudents()
  }
}
</script>

<style scoped>
.icon-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  margin-bottom: 4px;
}
</style>

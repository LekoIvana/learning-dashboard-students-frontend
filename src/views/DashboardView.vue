<template>
  <v-app>
    <v-layout class="bg-grey-lighten-4">
      <!-- Sidebar -->
      <v-navigation-drawer permanent color="#f8f9fa" width="260">
        <v-list-item>
          <v-list-item-avatar>
            <v-icon color="primary">mdi-school</v-icon>
          </v-list-item-avatar>
          <v-list-item-content>
            <v-list-item-title class="text-h6 font-weight-bold">Learning Dashboard</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-divider class="my-2"></v-divider>
        <v-list nav density="compact">
          <v-list-item prepend-icon="mdi-view-dashboard" title="Dashboard" />
          <v-list-item prepend-icon="mdi-email-outline" title="Messages" />
          <v-list-item prepend-icon="mdi-account-outline" title="Profile" />
          <v-list-item prepend-icon="mdi-bell-ring-outline" title="Updates" />
          <v-list-item prepend-icon="mdi-cog-outline" title="Settings" />
          <v-list-item
              to="/studenti"
              prepend-icon="mdi-account-search"
              title="Studenti"
          />

        </v-list>
      </v-navigation-drawer>

      <v-main>
        <v-app-bar flat color="white">
          <v-spacer></v-spacer>
          <v-btn icon><v-icon>mdi-bell</v-icon></v-btn>
          <v-avatar size="40">
            <v-img src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png" />
          </v-avatar>
        </v-app-bar>

        <v-container fluid class="pa-4">
          <!-- Info Cards Section -->
          <v-row class="mb-6" align="center" justify="space-around">
  <!-- Ukupno učenika -->
        <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
          <v-img src="/people.png" width="50" height="50" contain />
        </div>
        <div class="text-subtitle-1 font-weight-bold mt-1">Ukupno</div>
        <div class="text-h5 font-weight-bold">{{ summary.total_students }}</div>
      </v-col>


  <!-- Prosječna ocjena -->
        <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
          <v-img src="/bar-graph.png" contain width="50" height="50" class="mb-1" />
        </div>
          
          <div class="text-subtitle-1 font-weight-bold mt-1">Prosj. ocjena</div>
          <div class="text-h5 font-weight-bold">{{ summary.avg_final_score }}</div>
        </v-col>

  <!-- nije položilo -->
      <v-col cols="6" md="2" class="text-center">
        <div class="icon-wrapper">
        <v-img src="/analytics (1).png" contain width="100" height="100" class="mb-1" />
      </div>
        
        <div class="text-subtitle-1 font-weight-bold mt-1">Nije položilo</div>
        <div class="text-h5 font-weight-bold">{{ summary.fail_rate }}%</div>
      </v-col>
</v-row>


          <!-- Gender Stats -->
          <!-- Gender Stats + StudentsAverageScore + donja kartica -->
          <v-row dense class="mb-6" align="stretch">
  <!-- Lijevi stupac -->
  <v-col cols="12" md="8">
    <v-row dense>
      <!-- Muškarci -->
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

      <!-- Žene -->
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

      <!-- Pregled aktivnosti -->
      <v-col cols="12">
        <v-card class="pa-4" elevation="1" style="height: 260px">
        <h4 class="text-subtitle-2 font-weight-bold mb-2">Pregled aktivnosti</h4>
    
    <!-- Komponenta s grafom -->
        <AttendanceBarChart v-if="attendanceData.length" :dataset="attendanceData" />


        </v-card>
      </v-col>

    </v-row>
  </v-col>

  <!-- Desni stupac: StudentsAverageScore s točno određenom visinom -->
          <v-col cols="12" md="4">
            <div style="height: 100%; min-height: 100%; max-height: 380px;">
              <StudentsAverageScore :students="topStudents" style="height: 100%;" />
            </div>
          </v-col>
    </v-row>



          <!-- Search & Student Cards -->
          <v-card class="pa-4 mb-6" elevation="1">
            <v-text-field
              v-model="searchQueryInput"
              label="Unesi ime i prezime učenika"
              append-inner-icon="mdi-magnify"
              @click:append-inner="searchStudent"
              clearable
              dense
              solo
              hide-details
              class="mb-4"
            />

            <v-row v-if="selectedStudent.full_name">
  <v-col cols="12">
    <v-card class="pa-6 mb-6" elevation="2">
      <!-- Ime i prezime -->
      <div class="text-center mb-6">
        <h2 class="text-h4 font-weight-bold mb-2">{{ selectedStudent.full_name }}</h2>
        <p class="text-subtitle-2 text-grey-darken-1">Detaljan prikaz učenika</p>
        <v-divider class="my-4"></v-divider>
      </div>

      <!-- Osnovne informacije -->
      <v-row dense class="mb-6 text-center">
  <v-col cols="12" sm="6" md="3" class="d-flex flex-column align-center">
    <div class="d-flex flex-column align-center mb-1">
      <img src="/mail.png" width="30" height="30" class="mb-1" />
      <p class="text-caption text-grey mb-0">Email</p>
    </div>
    <p class="font-weight-medium">{{ selectedStudent.Email }}</p>
  </v-col>

  <v-col cols="12" sm="6" md="3" class="d-flex flex-column align-center">
    <div class="d-flex flex-column align-center mb-1">
      <img src="/yes.png" width="30" height="30" class="mb-1" />
      <p class="text-caption text-grey mb-0">Spol</p>
    </div>
    <p class="font-weight-medium">{{ selectedStudent.Gender }}</p>
  </v-col>

  <v-col cols="12" sm="6" md="3" class="d-flex flex-column align-center">
    <div class="d-flex flex-column align-center mb-1">
      <img src="/check.png" width="30" height="30" class="mb-1" />
      <p class="text-caption text-grey mb-0">Prisustvo</p>
    </div>
    <p class="font-weight-medium">{{ selectedStudent['Attendance (%)'] }}%</p>
  </v-col>

  <v-col cols="12" sm="6" md="3" class="d-flex flex-column align-center">
    <div class="d-flex flex-column align-center mb-1">
      <img src="/mark.png" width="30" height="30" class="mb-1" />
      <p class="text-caption text-grey mb-0">Finalna ocjena</p>
    </div>
    <p class="font-weight-medium">{{ selectedStudent.Final_Score }}</p>
  </v-col>
</v-row>


      <v-divider class="my-4"></v-divider>

      <!-- Grafovi -->
     <!-- Red 1: Prva dva grafa -->
<!-- RED 1 -->
<!-- RED 1 -->
<v-row class="mt-4">
  <!-- Lijevi graf -->
  <v-col cols="12" md="6" class="pr-4">
    <div class="d-flex align-center justify-center mb-2">
      <v-icon size="20" color="#58B78C" class="mr-2">mdi-sleep</v-icon>
      <span class="text-subtitle-2 font-weight-medium">San vs. Učenje</span>
    </div>
    <div class="d-flex justify-center">
      <StudentBarChart :student="selectedStudent"
       style="height: 400px; width: 100%;" 

      
      />
    </div>
  </v-col>

  <!-- Desni graf s VERTIKALNOM CRTOM -->
  <v-col cols="12" md="6" class="pl-4" style="border-left: 1px solid #e0e0e0;">
    <div class="d-flex align-center justify-center mb-2">
      <v-icon size="20" color="#E34B4C" class="mr-2">mdi-chart-line</v-icon>
      <span class="text-subtitle-2 font-weight-medium">Angažman vs. Stres</span>
    </div>
    <div class="d-flex justify-center">
      <EngagementStressChart
        :attendance="selectedStudent['Attendance (%)']"
        :studyHours="selectedStudent.Study_Hours_per_Week"
        :stressLevel="selectedStudent['Stress_Level (1-10)']"
        style="height: 180px; width: 100%; max-width: 320px;"
      />
    </div>
  </v-col>
</v-row>

<!-- RED 2 -->
<v-row class="mt-4">
  <!-- Lijevi graf -->
  <v-col cols="12" md="6" class="pr-4">
    <div class="d-flex align-center justify-center mb-2">
      <v-icon size="20" color="#57D0E6" class="mr-2">mdi-home-city-outline</v-icon>
      <span class="text-subtitle-2 font-weight-medium">Obiteljski faktori</span>
    </div>
    <div class="d-flex justify-center">
      <SocioEconomicPieChart
        :education="selectedStudent.Parent_Education_Level"
        :income="selectedStudent.Family_Income_Level"
        :internet="selectedStudent.Internet_Access_at_Home"
        :activities="selectedStudent.Extracurricular_Activities"
        style="height: 180px; width: 100%; max-width: 320px;"
      />
    </div>
  </v-col>

  <!-- Desni graf s VERTIKALNOM CRTOM -->
  <v-col cols="12" md="6" class="pl-4" style="border-left: 1px solid #e0e0e0;">
    <div class="d-flex align-center justify-center mb-2">
      <v-icon size="20" color="#FADC60" class="mr-2">mdi-chart-bar</v-icon>
      <span class="text-subtitle-2 font-weight-medium">Ocjene po tipu</span>
    </div>
    <div class="d-flex justify-center text-grey text-caption" style="height: 140px; display: flex; align-items: center;">
      Graf dolazi uskoro
    </div>
  </v-col>
</v-row>





    </v-card>
  </v-col>
</v-row>




            <v-row v-if="foundStudents.length > 1" dense class="mt-4">
              <v-col
                v-for="student in paginatedStudents"
                :key="student.full_name"
                cols="12"
                md="4"
              >
                <v-card class="pa-4" elevation="1" @click="selectStudent(student)" style="cursor:pointer">
                  <v-card-title class="font-weight-medium">👤 {{ student.full_name }}</v-card-title>
                  <v-card-text>
                    <p><strong>Spol:</strong> {{ student.gender || 'Nepoznato' }}</p>
                    <p><strong>Finalna ocjena:</strong> {{ student.final_score ?? 'N/A' }}</p>
                  </v-card-text>
                </v-card>
              </v-col>

              <v-col cols="12">
                <v-pagination
                  v-model="pageProxy"
                  :length="totalPages"
                  class="mt-4"
                />
              </v-col>
            </v-row>
          </v-card>
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>

<script>
import StudentBarChart from '@/components/StudentBarChart.vue'
import EngagementStressChart from '@/components/EngagementStressChart.vue'
import SocioEconomicPieChart from '@/components/SocioEconomicPieChart.vue'
import StudentsAverageScore from '@/components/StudentsAverageScore.vue'
import AttendanceBarChart from '@/components/AttendanceBarChart.vue'




export default {
  name: 'DashboardView',

  components: {
  
      StudentBarChart,
      EngagementStressChart,
      SocioEconomicPieChart,
      StudentsAverageScore,
      AttendanceBarChart,
     

  },


  data() {
    return {
      searchQueryInput: '',
      topStudents: [],
      foundStudents: [],
      attendanceData: [],
      selectedStudent: {},
      currentPage: 1,
      studentsPerPage: 6,
      genderStats: {
        male: 0,
        female: 0,
        total: 0,
        male_percent: 0,
        female_percent: 0
      },
      summary: {
        total_students: 0,
        avg_final_score: 0,
        pass_rate: 0
      }
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.foundStudents.length / this.studentsPerPage)
    },
    paginatedStudents() {
      const start = (this.currentPage - 1) * this.studentsPerPage
      return this.foundStudents.slice(start, start + this.studentsPerPage)
    },
    pageProxy: {
      get() {
        return this.currentPage
      },
      set(val) {
        this.currentPage = val
      }
    }
  },
  methods: {
    searchStudent() {
  const query = this.searchQueryInput.trim() || ' '
  

  fetch(`http://127.0.0.1:8000/api/students/search?query=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(data => {
      this.foundStudents = data
      this.currentPage = 1

      if (data.length) {
        this.selectedStudent = data[0]

        // Priprema za graf ocjena
        this.selectedStudent.assessments = [
          { assessment: 'Assignments', student: this.selectedStudent.Assignments_Avg, group: 65 },
          { assessment: 'Quizzes', student: this.selectedStudent.Quizzes_Avg, group: 70 },
          { assessment: 'Projects', student: this.selectedStudent.Projects_Score, group: 68 },
          { assessment: 'Participation', student: this.selectedStudent.Participation_Score, group: 60 },
          { assessment: 'Midterm', student: this.selectedStudent.Midterm_Score, group: 66 },
          { assessment: 'Final', student: this.selectedStudent.Final_Score, group: 72 }
        ]

        // Priprema za graf angažmana (random vrijednosti)
        this.selectedStudent.engagement = Array.from({ length: 6 }, (_, i) => ({
          assessment: `Assessment ${i + 1}`,
          minutes: 10 + Math.floor(Math.random() * 10)
        }))
      }
    })
    .catch(err => {
      console.error("Greška prilikom pretrage:", err)
    })
},

    selectStudent(student) {
      this.selectedStudent = student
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
    fetchAttendanceStats() {
  fetch('http://127.0.0.1:8000/api/stats/attendance-score')
    .then(res => res.json())
    .then(data => {
      this.attendanceData = data
    })
    .catch(err => {
      console.error("Greška pri dohvaćanju attendance podataka:", err)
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
    this.fetchGenderStats()
    this.fetchSummary()
    this.searchStudent()
    this.fetchAttendanceStats()
    this.fetchTopStudents()

  }
}
</script>

<style scoped>
.v-card {
  border-radius: 12px;
  transition: box-shadow 0.2s ease;
}
.v-card:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
}
.text-caption {
  font-size: 0.9rem;
  color: #777;
}
.text-h6 {
  font-size: 1.4rem;
  font-weight: 700;
}
.text-subtitle-2 {
  font-size: 0.95rem;
  font-weight: 500;
  color: #888;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  margin-bottom: 4px;
}
.border-right {
  border-right: 1px solid #e0e0e0;
}


</style>

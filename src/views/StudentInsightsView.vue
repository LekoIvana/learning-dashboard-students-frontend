<template>
  <v-container fluid class="pa-4">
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
        style="background: linear-gradient(to bottom, #FADC60, #F8C15C); color: white; border-radius: 6px; font-size: 16px; font-weight: bold;"
      />

      <v-row v-if="selectedStudent.full_name">
        <v-col cols="12">
          <v-card class="pa-6 mb-6" elevation="2">
            
            <div class="text-center mb-6">
              <h2 class="text-h4 font-weight-bold mb-2">{{ selectedStudent.full_name }}</h2>
              <p class="text-subtitle-2 text-grey-darken-1">Detaljan prikaz učenika</p>
              <v-divider class="my-4"></v-divider>
            </div>

            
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
                  <p class="text-caption text-grey mb-0">Završna ocjena</p>
                </div>
                <p class="font-weight-medium">
                  {{ selectedStudent.Total_Score }}<span v-if="selectedStudent.Grade"> ({{ selectedStudent.Grade }})</span>
                </p>
              </v-col>
            </v-row>

            <v-divider class="my-4"></v-divider>

            
            <v-row class="mt-4" justify="center">
             
              <v-col cols="12" md="6" class="d-flex justify-center">
                <v-card flat class="pa-2" style="width: 100%; max-width: 650px; height: 425px;">
                  <StudentBarChart
                    v-if="selectedStudent && selectedStudent.Total_Score != null"
                    :student="selectedStudent"
                    style="width: 100%; height: 100%;"
                  />
                </v-card>
              </v-col>
              
              <v-col cols="12" md="6" class="d-flex justify-center">
                <v-card flat class="pa-2" style="width: 100%; max-width: 650px; height: 450px; padding-bottom: 30px;">
                  <StudentBalancePieChart
                    v-if="selectedStudent && selectedStudent.Sleep_Hours_per_Night != null"
                    :sleep="selectedStudent.Sleep_Hours_per_Night"
                    :study="selectedStudent.Study_Hours_per_Week"
                    :stress="selectedStudent['Stress_Level (1-10)']"
                    :attendance="selectedStudent['Attendance (%)']"
                    :score="selectedStudent.Total_Score"
                    style="width: 100%; height: 100%;"
                  />
                </v-card>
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
          <v-card
            class="pa-4"
            elevation="1"
            @click="selectStudent(student)"
            style="cursor:pointer"
          >
            <v-card-title class="font-weight-medium d-flex align-center">
              <img src="/graduate.png" alt="icon" width="20" height="20" class="mr-2" />
              {{ student.full_name || student['full_name'] || 'Nepoznato' }}
            </v-card-title>
            <v-card-text>
              <p><strong>Email:</strong> {{ student.Email || student.email || 'N/A' }}</p>
              <p><strong>Godine:</strong> {{ student.Age || student.age || 'N/A' }}</p>
              <p><strong>Odsjek:</strong> {{ student.Department || student.department || 'N/A' }}</p>
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12">
          <v-pagination v-model="pageProxy" :length="totalPages" class="mt-4" />
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
import StudentBarChart from '@/components/StudentBarChart.vue'
import StudentBalancePieChart from '@/components/StudentBalancePieChart.vue'

export default {
  name: 'StudentInsightsView',
  components: {
    StudentBarChart,
    StudentBalancePieChart
  },
  data() {
    return {
      searchQueryInput: '',
      foundStudents: [],
      selectedStudent: {},
      currentPage: 1,
      studentsPerPage: 6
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
          this.foundStudents = []
          this.foundStudents = data

          this.currentPage = 1
          if (data.length) {
            this.selectedStudent = data[0]
            this.selectedStudent.assessments = [
              { assessment: 'Assignments', student: this.selectedStudent.Assignments_Avg, group: 65 },
              { assessment: 'Quizzes', student: this.selectedStudent.Quizzes_Avg, group: 70 },
              { assessment: 'Projects', student: this.selectedStudent.Projects_Score, group: 68 },
              { assessment: 'Participation', student: this.selectedStudent.Participation_Score, group: 60 },
              { assessment: 'Midterm', student: this.selectedStudent.Midterm_Score, group: 66 },
              { assessment: 'Final', student: this.selectedStudent.Final_Score, group: 72 }
            ]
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
    }
  },
  mounted() {
    this.searchStudent()
  }
}
</script>

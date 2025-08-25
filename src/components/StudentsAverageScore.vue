<template>
  <v-card class="pa-4 d-flex flex-column h-100" elevation="1" rounded="lg" style="background-color: white;">
    
    <div class="d-flex justify-space-between align-center mb-4">
      <span class="text-uppercase font-weight-bold" style="letter-spacing: 1px; color: #90a4ae;">
        Završne ocjene
      </span>
    </div>

    
    <v-list dense class="flex-grow-1 overflow-y-auto">
      <v-list-item
        v-for="(student, index) in sortedStudents"
        :key="student.full_name"
        class="py-2 px-2 list-item"
      >
        <div class="d-flex justify-space-between align-center w-100">
          
          <div style="width: 28px; text-align: left;" class="font-weight-bold text-grey-darken-1">
            <span v-if="index < 3">{{ getMedal(index) }}</span>
            <span v-else>{{ index + 1 }}.</span>
          </div>

          
          <v-tooltip location="top">
            <template #activator="{ props }">
              <div v-bind="props" style="flex: 1; text-align: left;" class="d-flex align-center">
                <img src="/icons/user.png" width="18" height="18" class="mr-2" />
                <span class="text-body-2 font-weight-medium pastel-text">
                  {{ student.full_name }}
                </span>
              </div>
            </template>
            <span>{{ student.Email || 'Nema e-maila' }}</span>
          </v-tooltip>

          
          <div style="min-width: 70px; text-align: right;" class="d-flex align-center justify-end">
            <img src="/medal.png" width="16" height="16" class="mr-1" />
            <span class="text-body-2 font-weight-bold pastel-blue">
              {{ student.Total_Score }}<span v-if="student.Grade"> ({{ student.Grade }})</span>
            </span>
          </div>
        </div>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script>
export default {
  name: 'StudentsAverageScore',
  props: {
    students: {
      type: Array,
      required: true
    }
  },
  computed: {
    sortedStudents() {
      return [...this.students]
        .filter(s => s.Total_Score !== null && s.Total_Score !== undefined)
        .sort((a, b) => b.Total_Score - a.Total_Score)
    }
  },
  methods: {
    getMedal(index) {
      const medals = ['🥇', '🥈', '🥉']
      return medals[index]
    }
  }
}
</script>

<style scoped>
.pastel-text {
  color: #6c7a89;
}
.pastel-blue {
  color: #64b5f6;
}
.list-item:hover {
  background-color: #f8f9fa;
  border-radius: 6px;
  transition: background-color 0.2s ease;
}
</style>

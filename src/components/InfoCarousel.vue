<template>
  <v-card class="pa-4 text-center animated-card fixed-size-card" elevation="1">
    <transition name="fade" mode="out-in">
      <div
        :key="currentIndex"
        class="d-flex flex-column align-center justify-center w-100"
        style="height: 100%;"
      >
        <img
          v-if="insights[currentIndex]?.icon"
          :src="insights[currentIndex].icon"
          alt="Ikonica"
          width="32"
          height="32"
          class="mb-2 mx-auto"
        />
        <div class="message-text">
          {{ insights[currentIndex]?.message }}
        </div>
      </div>
    </transition>
  </v-card>
</template>

<script>
export default {
  name: 'InfoCarousel',
  data() {
    return {
      insights: [],
      currentIndex: 0
    }
  },
  mounted() {
    this.fetchInsights()
    setInterval(() => {
      if (this.insights.length > 0) {
        this.currentIndex = (this.currentIndex + 1) % this.insights.length
      }
    }, 5000)
  },
  methods: {
    fetchInsights() {
      fetch('http://127.0.0.1:8000/api/insights')
        .then(res => res.json())
        .then(data => {
          this.insights = data.insights || []
        })
        .catch(err => console.error("Greška kod dohvaćanja uvida:", err))
    }
  }
}
</script>

<style scoped>
.animated-card {
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
  background-color: #ffffff;
  border-radius: 12px;
}
.fixed-size-card {
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.6s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.message-text {
  font-size: 1.9rem;
  font-weight: 600;
  text-align: center;
}
</style>

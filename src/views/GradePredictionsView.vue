<template>
  <div class="pa-4 pa-md-6">
   
    <v-row>
      <v-col cols="12" class="text-center">
        <h1 class="title-highlight">Predikcija završne ocjene</h1>
      </v-col>
    </v-row>

    
    <div class="model-accuracy-container mb-8">
      <div class="model-column">
        <div class="model-title">
          <v-icon color="#FADC60" size="small" class="mr-1">mdi-robot</v-icon>
          Random Forest (Strojno učenje)
        </div>
        <div class="model-value">
          {{ metrics.ml_model?.accuracy !== undefined ? metrics.ml_model.accuracy + '%' : '–' }}
        </div>
        <div class="model-label">Točnost modela</div>
      </div>
      <div class="vertical-divider"></div>
      <div class="model-column">
        <div class="model-title">
          <v-icon color="#57D0E6" size="small" class="mr-1">mdi-brain</v-icon>
          Neural Network (Duboko učenje)
        </div>
        <div class="model-value">
          {{ metrics.dl_model?.accuracy !== undefined ? metrics.dl_model.accuracy + '%' : '–' }}
        </div>
        <div class="model-label">Točnost modela</div>
      </div>
    </div>

    
    <p class="mb-6 text-subtitle-2 text-center">Unesi vrijednosti za svakog učenika:</p>

    
    <v-card class="pa-4 mb-6" elevation="2" rounded="xl">
      <v-form ref="form" lazy-validation>
        <v-row dense>
          <v-col cols="12" md="6" v-for="(value, key) in form" :key="key" class="px-2">
            <v-text-field
              v-model.number="form[key]"
              :label="labels[key]"
              type="number"
              variant="outlined"
              density="comfortable"
              rounded="xl"
              :step="0.1"
              required
            >
              <template v-slot:prepend-inner>
                <v-tooltip bottom>
                  <template v-slot:activator="{ on, attrs }">
                    <img
                      :src="iconMap[key]"
                      alt="ikona"
                      class="input-icon"
                      v-bind="attrs"
                      v-on="on"
                    />
                  </template>
                  <span>{{ labels[key] }}</span>
                </v-tooltip>
              </template>
            </v-text-field>
          </v-col>
        </v-row>
      
        <div class="mt-4 d-flex flex-wrap align-center">
          <v-btn
            class="custom-btn"
            :loading="loading"
            rounded
            size="large"
            @click="makePrediction"
          >
            <img src="/calculator.png" class="btn-icon mr-2" />
            Izračunaj predikciju
          </v-btn>
          <v-btn variant="text" class="ml-3 text-btn" @click="resetForm">
            <img src="/cancel.png" class="btn-icon mr-2" />
            Poništi unos
          </v-btn>
          <v-btn variant="text" class="ml-1 text-btn" @click="fillDemo">
            <img src="/training-program.png" class="btn-icon mr-2" />
            Popuni demo
          </v-btn>
        </div>
      </v-form>
    </v-card>

   
    <v-expand-transition>
      <v-card
        v-if="mlPrediction !== null || dlPrediction !== null"
        class="pa-0 result-card-clean"
        elevation="1"
        rounded="2xl"
      >
       
        <div class="result-header d-flex flex-column align-center">
          <img src="/graduate.png" alt="diploma" class="graduate-big-icon mb-2" />
          <span class="badge-prediction mt-1 mb-4">Predikcija završne ocjene</span>
        </div>
        
        <div class="result-body d-flex flex-row justify-center align-stretch">
          
          <div class="predict-card predict-card-ml mr-vs">
            <div class="d-flex align-center justify-center mb-2">
              <v-icon class="mr-2" size="28" color="#333">mdi-robot</v-icon>
              <div class="text-subtitle-2 font-weight-bold">Strojno učenje</div>
            </div>
            <div class="big-grade">{{ mlPrediction !== null ? mlPrediction : '–' }}</div>
            <div class="grade-label">Random Forest model</div>
          </div>
          
          <div class="vs-separator d-flex align-center justify-center">
            <v-icon color="#bbbbbb" size="30">mdi-sword-cross</v-icon>
          </div>
          
          <div class="predict-card predict-card-dl ml-vs">
            <div class="d-flex align-center justify-center mb-2">
              <v-icon class="mr-2" size="28" color="#333">mdi-brain</v-icon>
              <div class="text-subtitle-2 font-weight-bold">Duboko učenje</div>
            </div>
            <div class="big-grade">{{ dlPrediction !== null ? dlPrediction : '–' }}</div>
            <div class="grade-label">Neural Network model</div>
          </div>
        </div>
      </v-card>
    </v-expand-transition>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "GradePredictions",
  data() {
    return {
      form: {
        Attendance: null,
        Midterm: null,
        Final: null,
        Assignments: null,
        Quizzes: null,
        Participation: null,
        Projects: null,
        StudyHours: null,
        Stress: null,
        Sleep: null,
      },
      labels: {
        Attendance: "Prisustvo (%)",
        Midterm: "Srednjoročni ispit (0–100)",
        Final: "Završni ispit (0–100)",
        Assignments: "Zadaće (0–100)",
        Quizzes: "Kvizovi (0–100)",
        Participation: "Sudjelovanje (0–100)",
        Projects: "Projektni zadaci (0–100)",
        StudyHours: "Sati učenja tjedno",
        Stress: "Stres (1–10)",
        Sleep: "Sati sna po noći",
      },
      iconMap: {
        Attendance: "/check.png",
        Midterm: "/mark.png",
        Final: "/good-score.png",
        Assignments: "/assignment.png",
        Quizzes: "/quiz.png",
        Participation: "/participation.png",
        Projects: "/coordinator.png",
        StudyHours: "/study.png",
        Stress: "/overthinking.png",
        Sleep: "/enough-sleep.png",
      },
      mlPrediction: null,
      dlPrediction: null,
      metrics: {},
      loading: false,
    };
  },
  mounted() {
    this.fetchMetrics();
  },
  methods: {
    async makePrediction() {
      const values = Object.values(this.form);
      if (values.some((v) => v === null || isNaN(v))) {
        alert("Molimo unesite sve vrijednosti.");
        return;
      }
      this.loading = true;
      try {
        const res = await axios.post("http://127.0.0.1:8000/api/predict", this.form);
        this.mlPrediction = res.data.ml_prediction;
        this.dlPrediction = res.data.dl_prediction;
      } catch (err) {
        console.error("Greška pri slanju podataka:", err);
        alert("Došlo je do pogreške pri predikciji.");
      } finally {
        this.loading = false;
      }
    },
    async fetchMetrics() {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/model-metrics");
        this.metrics = res.data;
      } catch (err) {
        console.error("Greška pri dohvaćanju metrika:", err);
      }
    },
    resetForm() {
      Object.keys(this.form).forEach((key) => {
        this.form[key] = null;
      });
      this.mlPrediction = null;
      this.dlPrediction = null;
    },
    fillDemo() {
      this.form = {
        Attendance: 85,
        Midterm: 78,
        Final: 88,
        Assignments: 92,
        Quizzes: 80,
        Participation: 70,
        Projects: 90,
        StudyHours: 12,
        Stress: 5,
        Sleep: 7,
      };
    },
  },
};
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

.input-icon {
  width: 20px;
  height: 20px;
  margin-right: 6px;
}

.student-big-icon,
.graduate-big-icon {
  width: 62px;
  height: 62px;
  opacity: 0.98;
  filter: drop-shadow(0 2px 8px rgba(87,208,230,0.13));
  animation: floatGradIcon 1.1s cubic-bezier(.56,.06,.36,1.28);
}
@keyframes floatGradIcon {
  0% { transform: scale(0.7) translateY(20px); opacity:0; }
  80% { transform: scale(1.08) translateY(-5px); opacity:1;}
  100% { transform: scale(1) translateY(0); opacity:1;}
}

.badge-prediction {
  background: linear-gradient(90deg, #fadc60 60%, #57d0e6 100%);
  color: #232323;
  font-size: 1.1rem;
  padding: 5px 20px;
  border-radius: 1.5em;
  font-weight: 700;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 10px rgba(250, 220, 96, 0.10);
  border: 1.5px solid #fff;
}

.model-accuracy-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px;
  margin-bottom: 32px;
}

.model-column {
  text-align: center;
  max-width: 280px;
}

.model-title {
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.model-value {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
}

.model-label {
  font-size: 0.8rem;
  color: #777;
  margin-top: 4px;
}

.vertical-divider {
  width: 1px;
  background-color: #ccc;
  height: 70px;
}

.custom-btn {
  background-color: #57D0E6;
  color: white;
  transition: 0.3s ease;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.custom-btn:hover {
  background-color: #42bdd3;
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.text-btn {
  font-weight: 500;
  text-transform: none;
}


.result-card-clean {
  background: linear-gradient(180deg, #fffdfa 88%, #f4faff 100%);
  border-radius: 30px;
  box-shadow: 0 6px 24px rgba(87, 208, 230, 0.08);
  padding: 0;
  margin-top: 30px;
  margin-bottom: 18px;
  overflow: visible;
  animation: scaleInResult .33s cubic-bezier(.51,.1,.41,1.25);
}

@keyframes scaleInResult {
  0% { transform: scale(.92) translateY(32px); opacity:0;}
  80%{ transform:scale(1.04);}
  100% { transform: scale(1) translateY(0); opacity:1;}
}

.result-header {
  padding-top: 24px;
  padding-bottom: 8px;
}

.result-body {
  padding: 12px 28px 28px 28px;
  width: 100%;
  display: flex;
  align-items: stretch;
  justify-content: center;
  position: relative;
}

.predict-card {
  border-radius: 22px;
  min-width: 260px;
  min-height: 132px;
  flex: 1 1 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 20px 0 rgba(87,208,230,0.09);
  transition: box-shadow 0.2s, transform 0.2s;
  margin-bottom: 0;
  animation: cardAppear .46s cubic-bezier(.45,.1,.33,1.32);
}
@keyframes cardAppear {
  0% { transform: scale(.95); opacity: 0.7;}
  100% { transform: scale(1); opacity: 1;}
}

.predict-card-ml {
  background: #fadc60;
  margin-right: 18px;
  border: 2.5px solid #fae98c;
}

.predict-card-dl {
  background: #57d0e6;
  margin-left: 18px;
  border: 2.5px solid #b0e8f8;
}

.big-grade {
  font-size: 2.4rem; 
  font-weight: 900;
  color: #232323;
  margin: 4px 0 0 0;   
  letter-spacing: 1px;
  line-height: 1.05;    
  text-shadow: none;    
}


.grade-label {
  font-size: 0.97rem;
  color: #353535;
  margin-top: 2px;
  font-weight: 500;
  opacity: 0.82;
  letter-spacing: 0.3px;
}

.vs-separator {
  width: 48px;
  flex: 0 0 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.65;
  font-size: 1.7rem;
  margin-left: 0;
  margin-right: 0;
}

@media (max-width: 900px) {
  .result-body {
    flex-direction: column;
    padding: 12px 10px 22px 10px;
    gap: 16px;
  }
  .predict-card-ml, .predict-card-dl {
    margin: 0 0 18px 0 !important;
    min-width: 80%;
    max-width: 95vw;
  }
  .vs-separator {
    width: 100%;
    flex: unset;
    justify-content: center;
    margin: 0 0 15px 0;
    font-size: 2.1rem;
  }
}
</style>

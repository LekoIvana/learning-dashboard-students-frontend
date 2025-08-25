<template>
  <v-app>
    <v-layout>
      <!-- Sidebar s proširenjem i žutim gradijentom -->
      <v-navigation-drawer
        permanent
        rail
        width="80"
        class="pt-4 custom-gradient-nav"
      >
        
        <v-avatar size="44" class="d-block text-center mx-auto mb-6">
          <v-img src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png" />
        </v-avatar>

        
        <v-list nav density="compact">
          <v-list-item
            prepend-icon="mdi-view-dashboard"
            title="Početna"
            to="/"
            router
          />
          <v-list-item
            prepend-icon="mdi-account-outline"
            title="Studenti"
            to="/studenti"
            router
          />
          <v-list-item
            prepend-icon="mdi-chart-line"
            title="Analitika"
            to="/analitika"
            router
          />
        </v-list>
        <v-list-item
            prepend-icon="mdi-chart-bar"
            title="Grupa"
            to="/grupa"
            router
        />
      </v-navigation-drawer>

      
      <v-main>
        <v-container fluid class="pa-4">
          <router-view />
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>

<style scoped>
.custom-gradient-nav {
  background: linear-gradient(to bottom, #FADC60, #F8C15C);
  color: white;
}

.v-list-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}
</style>

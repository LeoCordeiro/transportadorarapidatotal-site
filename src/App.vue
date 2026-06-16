<template>
  <v-app style="background: var(--gradient-dark)">
    <ScrollProgressBar />
    <TTHeader />
    <v-main style="background: transparent">
      <router-view />
    </v-main>
    <TTFooter />
  </v-app>
</template>

<script setup>
import TTHeader from '@/components/TTHeader.vue'
import TTFooter from '@/components/TTFooter.vue'
import ScrollProgressBar from '@/components/ScrollProgressBar.vue'
</script>

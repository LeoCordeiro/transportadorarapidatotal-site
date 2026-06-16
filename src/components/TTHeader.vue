<template>
  <v-app-bar height="88" flat elevation="0" :class="['trt-header', { 'with-bg': showBg }]">
    <v-container class="d-flex align-center" style="max-width:1280px; position:relative">

      <v-btn icon class="mr-2 d-md-none" @click="drawer = !drawer" variant="text" color="white">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <!-- LOGO ESQUERDA - GRANDE -->
      <router-link to="/" style="text-decoration:none; display:flex; align-items:center">
        <img :src="require('@/assets/logo-transportadora.png')" class="logo-main" alt="Transportadora Rápida Total" />
      </router-link>

      <!-- NAV CENTRO -->
      <nav class="d-none d-md-flex align-center nav-center">
        <router-link to="/sobre" class="nav-link">Sobre</router-link>
        <router-link to="/como-funciona" class="nav-link">Como funciona</router-link>
        <router-link to="/parceiro" class="nav-link">Seja parceiro</router-link>
      </nav>

      <v-spacer />

      <!-- CTA DIREITA -->
      <router-link to="/solicitar" class="nav-cta d-none d-md-flex">
        Cotar frete
        <v-icon size="14" class="ml-1">mdi-arrow-right</v-icon>
      </router-link>

    </v-container>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="left" color="#0A1F44">
    <div class="pa-5" style="border-bottom: 1px solid rgba(255,255,255,0.08)">
      <img :src="require('@/assets/logo-transportadora.png')" style="height:56px; width:auto" alt="Transportadora Rápida Total" />
    </div>
    <v-list class="mt-2 pa-2">
      <v-list-item to="/" title="Início" prepend-icon="mdi-home-outline" base-color="white" />
      <v-list-item to="/sobre" title="Sobre" prepend-icon="mdi-information-outline" base-color="white" />
      <v-list-item to="/como-funciona" title="Como funciona" prepend-icon="mdi-help-circle-outline" base-color="white" />
      <v-list-item to="/parceiro" title="Seja parceiro" prepend-icon="mdi-handshake-outline" base-color="white" />
      <v-divider class="my-3" style="border-color:rgba(255,255,255,0.1)" />
      <v-list-item to="/solicitar" title="Cotar frete" prepend-icon="mdi-truck-outline" base-color="#0EA271" />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const drawer = ref(false)
const route = useRoute()
const scrolled = ref(false)

function onScroll() { scrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const showBg = computed(() => scrolled.value || route.path !== '/')
</script>

<style scoped>
.trt-header { background: transparent; transition: background 0.35s ease; }
.trt-header.with-bg { background: var(--gradient-dark); }
.logo-main { height: 76px; width: auto; display: block; }

.nav-center { position:absolute; left:50%; transform:translateX(-50%); gap:4px; }
.nav-link { text-decoration:none; color:rgba(255,255,255,0.65); font-size:13px; font-weight:500; padding:8px 14px; border-radius:4px; transition:all 0.2s; }
.nav-link:hover { color:#fff; background:rgba(255,255,255,0.06); }
.nav-cta { text-decoration:none; display:inline-flex; align-items:center; background:var(--c-green); color:#fff; font-size:13px; font-weight:700; padding:9px 18px; border-radius:4px; transition:all 0.2s; }
.nav-cta:hover { background:var(--c-green-dark); transform:translateY(-1px); }
</style>

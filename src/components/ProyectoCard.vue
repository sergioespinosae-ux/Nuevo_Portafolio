<template>
    <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title">{{ proyecto.titulo }}</h5>
      
      <button 
        @click="store.toggleFavorito(proyecto)"
        :class="['btn', store.esFavorito(proyecto.id) ? 'btn-danger' : 'btn-outline-danger']"
      >
        {{ store.esFavorito(proyecto.id) ? '❤️ En Favoritos' : '🤍 Guardar' }}
      </button>
    </div>
  </div>
</template>

<script setup>
/* global defineProps */
import { useFavoritosStore } from '../store/useFavoritos'
defineProps(['proyecto'])
const store = useFavoritosStore()

store.cargarFavoritos()
</script>

<style lang="scss" scoped>

</style>
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritosStore = defineStore('favoritos', () => {
  // State: Los datos
  const items = ref([])

  // Getters: Datos procesados (como computed)
  const totalFavoritos = computed(() => items.value.length)
  
  const esFavorito = (id) => items.value.some(p => p.id === id)

  // Actions: Funciones para cambiar el estado
  const toggleFavorito = (producto) => {
    const index = items.value.findIndex(p => p.id === producto.id)
    if (index > -1) {
      items.value.splice(index, 1) // Quitar si ya está
    } else {
      items.value.push(producto) // Agregar si no está
    }
    // Guardar en LocalStorage automáticamente
    localStorage.setItem('mis_favoritos', JSON.stringify(items.value))
  }

  // Cargar datos al iniciar
  const cargarFavoritos = () => {
    const guardados = localStorage.getItem('mis_favoritos')
    if (guardados) items.value = JSON.parse(guardados)
  }

  return { items, totalFavoritos, esFavorito, toggleFavorito, cargarFavoritos }
})
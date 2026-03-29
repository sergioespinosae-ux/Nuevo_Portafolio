<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <section class="py-5">
    <div class="container">
      <h2 class="text-center mb-5 fw-bold">Trayectoria</h2>
      
      <div class="timeline">
        <div v-for="(hito, index) in hitos" :key="index" class="timeline-item mb-5">
          <div class="timeline-dot bg-primary text-white shadow">
            {{ hito.icono }}
          </div>
          <div class="card border-0 shadow-sm timeline-card">
            <div class="card-body p-4">
              <span class="badge bg-primary-subtle text-primary mb-2">{{ hito.fecha }}</span>
              <h5 class="card-title fw-bold">{{ hito.titulo }}</h5>
              <p class="card-text text-muted">{{ hito.descripcion }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/* eslint-disable vue/multi-word-component-names */
import { ref } from 'vue';

const hitos = ref([
  {
    fecha: '2025 - Presente',
    titulo: 'Bootcamp Desarrollador Frontend ',
    descripcion:
      'Creación de SPAs con Vue 3, Composition API y consumo de APIs REST, Node.js y bases de datos. Dominio de HTML, CSS y Bootstrap para layouts responsivos.',
    icono: '💻'
  },
  {
    fecha: '2022',
    titulo: 'Proyectista Senior Independiente',
    descripcion:
      'Especialización en Proyectos de Arquitectura, Ingenieria Mecanica y otros. Dominio de Autocad 2D-3D, Curso Intermedio de Revit, Curso Intermedio de Plant 3D y otros',
    icono: '🎓'
  },
  {
    fecha: '1988',
    titulo: 'Tecnico Universitario Dibujante Proyectista',
    descripcion: 'Titulo Obtenido en Universidad Tecnica Federico Santa Maria',
    icono: '🚀'
  }
]);
</script>

<style scoped>

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  padding-left: 2rem;
}

.timeline-item {
  position: relative;
}

/* El punto en la línea */
.timeline-dot {
  position: absolute;
  left: -2.85rem; /* Ajuste para centrar en la línea */
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  z-index: 1;
}

/* Efecto hover en las tarjetas */
.timeline-card {
  transition: transform 0.3s ease;
}

.timeline-card:hover {
  transform: translateX(10px);
  border-left: 4px solid var(--bs-primary) !important;
}

</style>
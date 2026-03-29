<template>
  <div class="row">
    <div 
      v-for="p in proyectos" 
      :key="p.id" 
      :ref="setElementosRef" 
      class="col-md-4 fade-in-up"
    >
      <div class="card shadow">
        <!-- Contenido de tu card de Bootstrap -->
        <div class="card-body">
          <h5>{{ p.titulo }}</h5>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useScrollAnimation } from '../composable/useScrollAnimation';
const { setElementosRef } = useScrollAnimation();

const proyectos = [
  { id: 1, titulo: 'Proyecto 1' },
  { id: 2, titulo: 'Proyecto 2' },
  { id: 3, titulo: 'Proyecto 3' },
];

</script>

<style lang="scss" scoped>

</style>
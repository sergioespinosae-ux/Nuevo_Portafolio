<template>
  <div class="container mt-5">
    <div v-if="proyectos.length > 7" class="row mb-4">
      <div class="col-12 col-md-6 mx-auto">
        <!-- Buscador visible solo con más de 7 proyectos -->
        <div class="input-group">
          <span class="input-group-text bg-primary text-white border-0">
             🔍
          </span>
          <input 
            v-model="busqueda" 
            type="text" 
            class="form-control shadow-sm" 
            placeholder="Buscar por nombre o tecnología..."
          />
        </div>
        <p class="text-muted mt-2 small" v-if="busqueda">
          Resultados encontrados: {{ proyectosFiltrados.length }}
        </p>
      </div>
    </div>

    <!-- Lista de Proyectos -->
    <div class="row g-4">
      <div v-for="proyecto in proyectosFiltrados" :key="proyecto.id" class="col-12 col-sm-6 col-md-4">
        <div class="proyecto-card h-100">
          <!-- Cabecera con gradiente -->
          <div class="proyecto-card__header" :style="{ background: proyecto.color || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }">
            <span class="proyecto-card__icono">{{ proyecto.icono || '🖥️' }}</span>
          </div>
          <!-- Cuerpo -->
          <div class="proyecto-card__body">
            <h5 class="proyecto-card__titulo">{{ proyecto.titulo }}</h5>
            <p class="proyecto-card__desc text-muted small">{{ proyecto.descripcion || 'Proyecto de desarrollo Frontend.' }}</p>
            <div class="mb-3">
              <span v-for="tag in (proyecto.tech ? proyecto.tech.split(', ') : [])" :key="tag" class="badge bg-primary-subtle text-primary me-1">
                {{ tag }}
              </span>
            </div>
            <div class="d-flex gap-2 flex-wrap">
              <a 
                v-if="proyecto.demo"
                :href="proyecto.demo" 
                target="_blank" rel="noopener" 
                class="btn btn-sm btn-primary"
              >
                <i class="bi bi-box-arrow-up-right me-1"></i> Ver App
              </a>
              <button v-else class="btn btn-sm btn-primary" disabled>
                <i class="bi bi-box-arrow-up-right me-1"></i> Ver App
              </button>
              <a 
                v-if="proyecto.github" 
                :href="proyecto.github" 
                target="_blank" rel="noopener" 
                class="btn btn-sm btn-outline-dark"
              >
                <i class="bi bi-github me-1"></i> GitHub
              </a>
              <button v-else class="btn btn-sm btn-outline-dark" disabled>
                <i class="bi bi-github me-1"></i> GitHub
              </button>
              <a 
                v-if="proyecto.netlify" 
                :href="proyecto.netlify" 
                target="_blank" rel="noopener" 
                class="btn btn-sm btn-outline-success"
              >
                <i class="bi bi-cloud-arrow-up me-1"></i> Netlify
              </a>
              <button v-else class="btn btn-sm btn-outline-success" disabled>
                <i class="bi bi-cloud-arrow-up me-1"></i> Netlify
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay resultados -->
      <div v-if="proyectosFiltrados.length === 0" class="text-center mt-5">
        <p class="fs-4 text-muted">No encontramos proyectos que coincidan con "{{ busqueda }}" 😅</p>
      </div>
    </div>
  </div>
</template>



<script setup>
import { ref, computed } from 'vue';


const proyectos = ref([
  { 
    id: 1, 
    titulo: 'App de Clima M8 (Final)', 
    tech: 'Vue 3, Vuex, Bootstrap, OpenWeather API',
    descripcion: 'SPA en Vue 3 que consume datos meteorológicos en tiempo real, maneja estado con Vuex y presenta estadísticas semanales junto con alertas automáticas.',
    icono: '🌤️',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    github: 'https://github.com/sergioespinosae-ux/AppClimaM8',
    netlify: 'https://app.netlify.com/projects/appclimam8/overview',
    demo: 'https://appclimam8.netlify.app/#/'
  },
  { 
    id: 2, 
    titulo: 'App de Clima M7', 
    tech: 'HTML, CSS, JavaScript, OpenWeather API',
    descripcion: 'Aplicación del clima en tiempo real usando OpenWeather API con búsqueda por ciudad.',
    icono: '🌤️',
    color:  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    github: 'https://github.com/sergioespinosae-ux/ClimaAppM7',
    netlify: 'https://app.netlify.com/projects/appclimam7/overview',
    demo: 'https://appclimam7.netlify.app/#/'  
  },
  { 
    id: 3, 
    titulo: 'Dashboard Finanzas', 
    tech: 'Vue, Bootstrap',
    descripcion: 'Panel de control financiero con gráficos, métricas y visualización de datos.',
    icono: '📊',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
]);


const busqueda = ref('');


const proyectosFiltrados = computed(() => {
  const query = busqueda.value.toLowerCase();
  return proyectos.value.filter(p => 
    p.titulo.toLowerCase().includes(query) || 
    p.tech.toLowerCase().includes(query)
  );
});
</script>

<style scoped>
.proyecto-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  background: #fff;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.proyecto-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.proyecto-card__header {
  height: clamp(100px, 15vw, 140px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.proyecto-card__icono {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.2));
}

.proyecto-card__body {
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.proyecto-card__titulo {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 0.4rem;
}

.proyecto-card__desc {
  flex: 1;
  line-height: 1.5;
}
</style>
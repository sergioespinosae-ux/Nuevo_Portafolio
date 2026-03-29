<template>
  <div>
    <!-- Hero -->
    <section class="hero py-5">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-12 col-md-7 order-2 order-md-1">
            <h1 class="hero__nombre">Sergio Espinosa</h1>
            <h2 class="hero__rol">Desarrollador Frontend</h2>
            <p class="hero__desc text-muted mt-3">
              Especializado en Vue 3, diseño de interfaces responsivas y experiencia de usuario.
              Combino mi trayectoria técnica con creatividad para construir aplicaciones web modernas.
            </p>
            <div class="d-flex gap-3 mt-4 flex-wrap">
              <router-link to="/proyectos" class="btn btn-primary btn-lg px-4">
                <i class="bi bi-grid me-2"></i>Ver Proyectos
              </router-link>
              <router-link to="/contacto" class="btn btn-outline-secondary btn-lg px-4">
                <i class="bi bi-envelope me-2"></i>Contactar
              </router-link>
            </div>
          </div>
          <div class="col-12 col-md-5 text-center order-1 order-md-2">
            <div class="hero__avatar-wrapper">
              <img src="@/assets/sergio.png" alt="Sergio Espinosa" class="hero__avatar" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section class="skills py-4 bg-light">
      <div class="container">
        <h2 class="text-center fw-bold mb-4">Tecnologías</h2>
        <div class="row g-2 justify-content-center">
          <div v-for="skill in skills" :key="skill.nombre" class="col-4 col-sm-3 col-md-2">
            <div class="skill-card text-center p-2">
              <div class="skill-card__icono">{{ skill.icono }}</div>
              <p class="skill-card__nombre mt-1 mb-0">{{ skill.nombre }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trayectoria -->
    <Timeline />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Timeline from '@/components/Timeline.vue';

const skills = ref([
  { nombre: 'HTML5',       icono: '🌐' },
  { nombre: 'CSS3',        icono: '🎨' },
  { nombre: 'JavaScript',  icono: '⚡' },
  { nombre: 'Vue 3',       icono: '💚' },
  { nombre: 'Bootstrap',   icono: '🅱️' },
  { nombre: 'Pinia',       icono: '🍍' },
  { nombre: 'Git',         icono: '🐙' },
  { nombre: 'REST APIs',   icono: '🔌' },
]);
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #f8f9ff 0%, #eef2ff 100%);
  min-height: 85vh;
  display: flex;
  align-items: center;
}

.hero__saludo {
  font-size: 1.1rem;
  color: #6366f1;
  font-weight: 600;
  letter-spacing: 0.05em;
  margin-bottom: 0.25rem;
}

.hero__nombre {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #1e1b4b;
  line-height: 1.1;
}

.hero__rol {
  font-size: clamp(1.2rem, 2.5vw, 1.6rem);
  font-weight: 600;
  color: #6366f1;
}

.hero__desc {
  font-size: 1.05rem;
  line-height: 1.7;
  max-width: 520px;
}

.hero__avatar-wrapper {
  position: relative;
  display: inline-block;
}

.hero__avatar-wrapper::before {
  content: '';
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  z-index: 0;
  opacity: 0.25;
}

.hero__avatar {
  width: clamp(160px, 40vw, 260px);
  height: clamp(160px, 40vw, 260px);
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #fff;
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.2);
  position: relative;
  z-index: 1;
}

.skill-card {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: default;
}

.skill-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(99, 102, 241, 0.15);
}

.skill-card__icono {
  font-size: 1.4rem;
}

.skill-card__nombre {
  font-size: 0.72rem;
  font-weight: 600;
  color: #374151;
}
</style>

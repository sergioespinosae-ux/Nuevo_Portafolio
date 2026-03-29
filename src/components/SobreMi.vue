<template>
  <section class="sobre-mi py-5">
    <div class="container">

      <!-- Encabezado -->
      <div class="text-center mb-5">
        <h2 class="fw-bold">Sobre mí</h2>
        <p class="text-muted">Mi historia, experiencia y lo que me motiva</p>
      </div>

      <!-- Foto + Bio -->
      <div class="row align-items-center g-4 mb-5">
        <div class="col-12 col-md-4 text-center">
          <div class="sobre-mi__foto-wrapper">
            <img src="@/assets/sergio.png" alt="Foto de Sergio" class="sobre-mi__foto" />
          </div>
          <!-- Badges -->
          <div class="mt-4 d-flex flex-wrap gap-2 justify-content-center">
            <span class="badge sobre-mi__badge">Vue 3</span>
            <span class="badge sobre-mi__badge">JavaScript</span>
            <span class="badge sobre-mi__badge">Bootstrap</span>
            <span class="badge sobre-mi__badge">HTML & CSS</span>
            <span class="badge sobre-mi__badge">Git</span>
          </div>
        </div>

        <div class="col-12 col-md-8">
          <div class="sobre-mi__card p-4 rounded-4 shadow-sm">
            <p>
              Soy <strong>Dibujante Proyectista Senior</strong> con experiencia en el desarrollo,
              representación y coordinación de proyectos técnicos, trayectoria que me ha permitido
              fortalecer competencias clave como la organización, la atención al detalle, el análisis
              y la resolución de problemas.
            </p>
            <p>
              Actualmente me encuentro orientado al <strong>Desarrollo FrontEnd</strong>, integrando
              mi experiencia técnica con nuevas habilidades en tecnologías web, diseño de interfaces
              y experiencia de usuario.
            </p>
            <p class="mb-0">
              Me caracterizo por asumir cada proyecto con compromiso, precisión y enfoque en la mejora
              continua. Mi objetivo es seguir creciendo en el área tecnológica y participar en
              proyectos donde pueda combinar criterio técnico, diseño y funcionalidad.
            </p>
          </div>

          <!-- Stats -->
          <div class="row g-3 mt-3">
            <div class="col-6">
              <div class="sobre-mi__stat text-center p-3 rounded-4 shadow-sm">
                <div class="sobre-mi__stat-num">35+</div>
                <div class="sobre-mi__stat-label">Años como Dibujante Proyectista</div>
              </div>
            </div>
            <div class="col-6">
              <div class="sobre-mi__stat text-center p-3 rounded-4 shadow-sm">
                <div class="sobre-mi__stat-num">En curso</div>
                <div class="sobre-mi__stat-label">Proyectos Frontend</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.sobre-mi__foto-wrapper {
  position: relative;
  display: inline-block;

  &::before {
    content: '';
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #a78bfa);
    opacity: 0.2;
    z-index: 0;
  }
}

.sobre-mi__foto {
  width: clamp(140px, 35vw, 200px);
  height: clamp(140px, 35vw, 200px);
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #fff;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.2);
  position: relative;
  z-index: 1;
}

.sobre-mi__badge {
  background: #eef2ff;
  color: #4338ca;
  font-weight: 600;
  font-size: 0.8rem;
  padding: 0.4em 0.85em;
  border-radius: 20px;
}

.sobre-mi__card {
  background: #fff;
  border-left: 4px solid #6366f1;

  p {
    line-height: 1.8;
    color: #444;
  }
}

.sobre-mi__stat {
  background: linear-gradient(135deg, #eef2ff 0%, #ede9fe 100%);
}

.sobre-mi__stat-num {
  font-size: 1.6rem;
  font-weight: 800;
  color: #4338ca;
}

.sobre-mi__stat-label {
  font-size: 0.72rem;
  color: #6b7280;
  font-weight: 500;
}
</style>

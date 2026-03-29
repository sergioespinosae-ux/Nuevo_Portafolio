<template>
  <section class="contacto py-5">
    <div class="container">

      <!-- Encabezado -->
      <div class="text-center mb-5">
        <h2 class="fw-bold">Contacto</h2>
        <p class="text-muted">¿Tienes un proyecto en mente? Escríbeme, con gusto te respondo.</p>
      </div>

      <div class="row g-4 justify-content-center">

        <!-- Info de contacto -->
        <div class="col-12 col-md-4">
          <div class="contacto-info p-4 rounded-4 shadow-sm">
            <h5 class="fw-bold mb-4">Información de contacto</h5>

            <div class="contacto-info__item">
              <div class="contacto-info__icon">📧</div>
              <div class="overflow-hidden">
                <p class="contacto-info__label">Email</p>
                <p class="contacto-info__value text-break">sergioespinosa.e@gmail.com</p>
              </div>
            </div>

            <div class="contacto-info__item">
              <div class="contacto-info__icon">📍</div>
              <div>
                <p class="contacto-info__label">Ubicación</p>
                <p class="contacto-info__value">Chile</p>
              </div>
            </div>

            <div class="contacto-info__item">
              <div class="contacto-info__icon">💼</div>
              <div>
                <p class="contacto-info__label">Disponibilidad</p>
                <p class="contacto-info__value">Abierto a oportunidades</p>
              </div>
            </div>

            <!-- Redes -->
            <div class="mt-4 d-flex gap-3">
              <a href="https://github.com/sergioespinosae-ux" target="_blank" rel="noopener" class="contacto-info__social">
                <i class="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/sergio-espinosa-bb114948" target="_blank" rel="noopener" class="contacto-info__social">
                <i class="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Formulario -->
        <div class="col-12 col-md-7">
          <div class="p-4 rounded-4 shadow-sm bg-white">
            <form @submit.prevent="enviarFormulario">

              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label fw-semibold">Nombre</label>
                  <input
                    v-model="formulario.nombre"
                    type="text"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errores.nombre }"
                    placeholder="Nombre completo"
                  />
                  <div v-if="errores.nombre" class="invalid-feedback">{{ errores.nombre }}</div>
                </div>

                <div class="col-12">
                  <label class="form-label fw-semibold">Email</label>
                  <input
                    v-model="formulario.email"
                    type="email"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errores.email }"
                    placeholder="Email"
                  />
                  <div v-if="errores.email" class="invalid-feedback">{{ errores.email }}</div>
                </div>

                <div class="col-12">
                  <label class="form-label fw-semibold">Mensaje</label>
                  <textarea
                    v-model="formulario.mensaje"
                    class="form-control form-control-lg"
                    :class="{ 'is-invalid': errores.mensaje }"
                    rows="5"
                    placeholder="Cuéntame sobre tu proyecto..."
                  ></textarea>
                  <div v-if="errores.mensaje" class="invalid-feedback">{{ errores.mensaje }}</div>
                </div>

                <div class="col-12">
                  <button type="submit" class="btn btn-primary btn-lg w-100" :disabled="enviando">
                    <span v-if="enviando">
                      <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                      Enviando...
                    </span>
                    <span v-else>
                      <i class="bi bi-send me-2"></i> Enviar Mensaje
                    </span>
                  </button>
                </div>
              </div>

              <!-- Éxito -->
              <div v-if="enviado" class="alert alert-success mt-3 d-flex align-items-center gap-2" role="alert">
                <i class="bi bi-check-circle-fill"></i>
                ¡Mensaje enviado! Te responderé pronto.
              </div>

              <!-- Error de envío -->
              <div v-if="errorEnvio" class="alert alert-danger mt-3 d-flex align-items-center gap-2" role="alert">
                <i class="bi bi-exclamation-triangle-fill"></i>
                {{ errorEnvio }}
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { useContacto } from '../composable/useContacto';

const { formulario, errores, enviando, enviado, errorEnvio, enviarFormulario } = useContacto();
</script>

<style scoped>
.contacto-info {
  background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
  color: #3730a3;
  border: 1px solid #c7d2fe;
}

.contacto-info h5 {
  color: #3730a3;
}

.contacto-info__item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.contacto-info__icon {
  font-size: 1.4rem;
  flex-shrink: 0;
}

.contacto-info__label {
  font-size: 0.75rem;
  opacity: 0.65;
  margin-bottom: 0.1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #3730a3;
}

.contacto-info__value {
  font-weight: 600;
  margin: 0;
  color: #1e1b4b;
}

.contacto-info__social {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.15);
  color: #3730a3;
  font-size: 1.1rem;
  text-decoration: none;
  transition: background 0.2s ease;
}

.contacto-info__social:hover {
  background: rgba(99, 102, 241, 0.3);
  color: #1e1b4b;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}
</style>


<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <section class="container my-5">
        <h2 class="text-center mb-4">Mis Proyectos</h2>
        <div v-if="cargando" class="text-center">Cargando...</div>
        <div v-else class="row g-4">
            <div v-for="proyecto in proyectos" :key="proyecto.id" class="col-md-4">
                <div class="card h-100 shadow-sm">
                    <img :src="proyecto.imagen" class="card-img-top" :alt="proyecto.nombre">
                    <div class="card-body">
                        <h5 class="card-title">{{ proyecto.nombre }}</h5>
                        <p class="card-text">{{ proyecto.descripcion }}</p>
                        <a :href="proyecto.link" class="btn btn-primary">Ver Proyecto</a>

                    </div>
                </div>
            </div>
        </div>
    </section>
    <form @submit.prevent="enviarFormulario" class="p-5 bg-light rounded">
        <div>
            <div class="mb-3">
                <label for="nombre" class="form-label">Nombre</label>
                <input v-model="formulario.nombre" :class="['form-control', { 'is-invalid': errores.nombre }]"/>
                <div class="invalid-feedback">{{ errores.nombre }}</div>
            </div>
            <button :disabled="enviando" class="btn btn-primary">
                {{ enviando ? 'Enviando...' : 'Enviar Mensaje' }}
            </button>
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" id="email" v-model="formulario.email" class="form-control" :class="{ 'is-invalid': errores.email }">
                <div v-if="errores.email" class="invalid-feedback">{{ errores.email }}</div>
            </div>
            <div class="mb-3">
                <label for="mensaje" class="form-label">Mensaje</label>
                <textarea id="mensaje" v-model="formulario.mensaje" class="form-control" :class="{ 'is-invalid': errores.mensaje }"></textarea>
                <div v-if="errores.mensaje" class="invalid-feedback">{{ errores.mensaje }}</div>
            </div>
            <button type="submit" class="btn btn-primary" :disabled="enviando">Enviar</button>

        </div>
        <h2 class="text-center mb-4">Contacto</h2>
    </form>
</template>

<script setup>
/* eslint-disable vue/multi-word-component-names */
import { onMounted, ref } from 'vue';
import axios from 'axios';
import { useContacto } from '../composable/useContacto';
const { formulario, errores, enviando, enviarFormulario } = useContacto();

const proyectos = ref([]);
const cargando = ref(true);

const obtenerProyectos = async () => {
    try {
        const response = await axios.get('http://tu-api.com');
        proyectos.value = response.data;
    } catch (error) {
        console.error('Error al obtener proyectos:', error);
    } finally {
        cargando.value = false;
    }

};

onMounted(obtenerProyectos);

</script>

<style lang="scss" scoped></style>
import { ref, computed } from 'vue';

export function useProyectos(listaInicial = []) {
    const proyectos = ref(listaInicial);
    const filtroSeleccionado = ref('todos');

    const proyectosFiltrados = computed(() => {
        if (filtroSeleccionado.value === 'todos') return proyectos.value;
        return proyectos.value.filter(proyecto => proyecto.categoria.includes(filtroSeleccionado.value));
    });

    const setFiltro = (tecnologia) => {
        filtroSeleccionado.value = tecnologia;
    };

    return {
        proyectosFiltrados,
        filtroSeleccionado,
        setFiltro
    };
}

import { ref, onMounted, onUnmounted } from 'vue';

export function useScrollAnimation() {
  // Lista de nodos a observar
  const elementosRef = ref([]);
  let observer = null;

  const crearObserver = () => {
    if (observer) return;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
  };

  onMounted(() => {
    crearObserver();
    elementosRef.value.forEach((el) => observer.observe(el));
  });

  onUnmounted(() => {
    if (observer) observer.disconnect();
    observer = null;
    elementosRef.value = [];
  });

  const setElementosRef = (el) => {
    if (!el) return;

    if (!elementosRef.value.includes(el)) {
      elementosRef.value.push(el);
    }

    // Si ya existe observer (render posterior), observa inmediatamente.
    crearObserver();
    if (observer) observer.observe(el);
  };

  return { setElementosRef };
}

import { ref, watch } from 'vue';

export function useDebouncedRef(initialValue, delay = 300) {
  const state = ref(initialValue);
  const debouncedValue = ref(initialValue);
  let timeout;

  watch(state, (newValue) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      debouncedValue.value = newValue;
    }, delay);
  });

  return { state, debouncedValue };
}
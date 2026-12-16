import { onScopeDispose, ref, watch, type Ref } from 'vue';

export function useDebouncedRef<T>(source: Ref<T>, delayMs = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>;
  let timerId: ReturnType<typeof setTimeout> | undefined;

  function clearTimer(): void {
    if (timerId !== undefined) {
      clearTimeout(timerId);
      timerId = undefined;
    }
  }

  watch(
    source,
    (newValue) => {
      clearTimer();
      timerId = setTimeout(() => {
        debounced.value = newValue;
      }, delayMs);
    },
    { immediate: true }
  );

  onScopeDispose(() => {
    clearTimer();
  });

  return debounced;
}
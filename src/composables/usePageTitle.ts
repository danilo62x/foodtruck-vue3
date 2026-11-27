import { watch, onUnmounted, type Ref } from 'vue'
import { BASE_TITLE } from './useTheme'

/** Sets the document title to "<title> · <base>" while the component is mounted. */
export function usePageTitle(title?: string | Ref<string | undefined>) {
  function apply(value?: string) {
    document.title = value ? `${value} · ${BASE_TITLE}` : BASE_TITLE
  }

  if (title && typeof title === 'object' && 'value' in title) {
    watch(title, (v) => apply(v), { immediate: true })
  } else {
    apply(title as string | undefined)
  }

  onUnmounted(() => {
    document.title = BASE_TITLE
  })
}

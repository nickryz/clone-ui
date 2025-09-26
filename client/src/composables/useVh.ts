import { onMounted, ref } from 'vue'

export default function useVh() {
  const vh = ref<number>(0)

  onMounted(async () => {
    vh.value = window.innerHeight * 0.01

    document.documentElement.style.setProperty('--vh', `${String(vh.value)}px`)
  })

  function getVh() {
    return document.documentElement.style.getPropertyValue('--vh')
  }

  return { getVh }
}

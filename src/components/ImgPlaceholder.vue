<!-- 
  ImgPlaceholder.vue
  Komponen gambar dengan fallback: kalau file belum ada / gagal load,
  tampilkan path-nya sebagai teks placeholder (berguna saat development).
-->
<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  src?: string
  alt?: string
  class?: string
}>()

const hasError = ref(false)

function onError() {
  hasError.value = true
}
</script>

<template>
  <!-- Kalau src ada dan belum error → tampilkan gambar -->
  <img
    v-if="props.src && !hasError"
    :src="props.src"
    :alt="props.alt ?? ''"
    :class="props.class"
    @error="onError"
  />

  <!-- Kalau src kosong atau gambar gagal load → tampilkan path sebagai placeholder -->
  <div
    v-else
    :class="props.class"
    class="w-full h-full flex items-center justify-center bg-pink-50 border border-dashed border-pink-300 rounded-inherit overflow-hidden p-1"
  >
    <span class="text-[9px] text-[#d21653]/70 text-center leading-tight break-all font-mono select-all px-1">
      {{ props.src || '(path belum diisi)' }}
    </span>
  </div>
</template>

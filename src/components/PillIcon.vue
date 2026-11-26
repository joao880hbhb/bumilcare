<script setup lang="ts">
defineProps<{
  active?: boolean
  taken?: boolean
}>()
</script>

<template>
  <!-- Icon Pill Kapsul Vitamin (Pink & Putih) -->
  <svg
    class="w-7 h-7 transform -rotate-45 drop-shadow-xs transition-transform"
    :class="(active || taken) ? 'scale-110' : 'opacity-85'"
    viewBox="0 0 40 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- Badan Kapsul Keseluruhan (Rounded Rectangle) -->
    <rect
      x="2"
      y="2"
      width="36"
      height="20"
      rx="10"
      fill="#ffffff"
      :stroke="(active || taken) ? '#ffffff' : '#f472b6'"
      stroke-width="1.8"
    />
    <!-- Separuh Kiri: Warna Pink -->
    <path
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10h8V2h-8z"
      fill="#f43f5e"
    />
    <!-- Garis Pemisah Tengah Kapsul -->
    <line x1="20" y1="2" x2="20" y2="22" stroke="#e11d48" stroke-width="1.4" />
    <!-- Highlight Kilau Kapsul -->
    <path d="M7 6h6" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.9" />
  </svg>
</template>

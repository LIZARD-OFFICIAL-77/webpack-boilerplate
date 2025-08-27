<template>
  <button @click="increment">
    Hello from Vue! {{ timesClicked }}
  </button>
</template>

<script setup>
import { ref } from 'vue'

const timesClicked = ref(0)

function increment() {
  timesClicked.value++
}
</script>

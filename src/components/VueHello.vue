<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>

<template>
  <div class="vue-component">
    <h2>Vue Component</h2>
    <p>Count: {{ count }}</p>
    <button @click="count++">Increment</button>
  </div>
</template>

<style scoped>
.vue-component {
  padding: 1rem;
  margin: 1rem 0;
  border: 1px solid #42b983;
  border-radius: 4px;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background-color: #3aa876;
}
</style>

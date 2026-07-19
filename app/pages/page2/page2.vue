<template>
  <div>
    <h1>Page2</h1>
    <button @click="count++">Click me</button>
    <p>Count: {{ count }}</p>
  </div>
</template>
<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>
<style scoped lang="less">
h1 {
  color: red;
}
</style>

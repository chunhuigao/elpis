<template>
  <div>
    <h1>Page2</h1>
    <button @click="count++">Click me</button>
    <p>Count: {{ count }}</p>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { add, isTextLangFunctionName } from '@common/utils';
const count = ref(0);
console.log(add(1, 2));
const ss = isTextLangFunctionName(3, 4);
if (ss > 3) {
  console.log('ss大于3');
}
</script>
<style scoped lang="less">
h1 {
  color: red;
}
</style>

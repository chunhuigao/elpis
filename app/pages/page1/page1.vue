<template>
  <div>
    <h1>Page1 this test</h1>
    <h1>Page1 this test</h1>
    <el-input v-model="text"></el-input>
    <button @click="onClickFn">Click me</button>
    <p>Count: {{ count }}</p>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { add, isTextLangFunctionName } from '@common/utils';
const count = ref(0);
const text = ref('title');

const onClickFn = () => {
  text.value = 'new title' + Math.random();
};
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

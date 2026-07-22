<template>
  <div>
    <h1>Page1 this test</h1>
    <h1>Page1 this test</h1>
    <el-input v-model="text"></el-input>
    <button @click="onClickFn">Click me</button>
    <p>Count: {{ count }}</p>

    <el-button type="primary" @click="getTableList">Click me</el-button>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column prop="name" label="姓名"></el-table-column>
      <el-table-column prop="age" label="年龄"></el-table-column>
    </el-table>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { add, isTextLangFunctionName } from '@common/utils';
import $curl from '@common/curl';
const count = ref(0);
const text = ref('title');

const tableData = ref([
  {
    name: '张三',
    age: 18,
  },
  {
    name: '李四',
    age: 20,
  },
]);

const getTableList = async () => {
  console.log('getTableList', 100);
  const res = await $curl({
    method: 'get',
    url: '/api/table/list',
  });
  if (res.success) {
    tableData.value = res.data;
  }
};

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

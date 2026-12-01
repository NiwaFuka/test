<script setup lang="ts">
  import { ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';

  const formMsg = '入力してください';
  const tableMessage = '結果';

  const show = ref(false);

  const onChange = () => {
    show.value = !show.value;
  };
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex gap-5 border">
      <div class="border border-blue-200 cursor-pointer" @click="onChange">入力フォーム</div>
      <div class="bg-white cursor-pointer" @click="onChange">一覧</div>
    </div>
    <Form :formMessage="formMsg" v-show="!show" />
    <Table :tableMessage="tableMessage" v-show="show" />
  </div>
</template>

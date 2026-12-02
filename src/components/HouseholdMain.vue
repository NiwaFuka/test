<script setup lang="ts">
  import { ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';

  const today = new Date();

  const formMsg = '入力してください';
  const tableMessage = '${ today.getMonth()+1}月';

  const show = ref(false);

  const onChangeForm = () => {
    show.value = true;
  };

  const onChangeList = () => {
    show.value = false;
  };
</script>

<template>
  <div class="w-full flex flex-col gap-5">
    <div class="flex bg-indigo-300 pt-2 pl-2">
      <div
        class="px-3 py-1 rounded-t-lg cursor-pointer"
        :class="show ? 'bg-indigo-200' : 'bg-white'"
        @click="onChangeList"
      >
        入力フォーム
      </div>
      <div
        class="ml-1 px-3 py-1 rounded-t-lg cursor-pointer"
        :class="show ? 'bg-white' : 'bg-indigo-200'"
        @click="onChangeForm"
      >
        一覧
      </div>
    </div>
    <Form :formMessage="formMsg" v-show="!show" class="m-3" />
    <Table :tableMessage="tableMessage" :today="today" v-show="show" class="m-3" />
  </div>
</template>

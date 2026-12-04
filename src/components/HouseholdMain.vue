<script setup lang="ts">
  import { ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';

  const formMessage = '入力してください';
  const tableMessage = '一覧';

  const showForm = ref(true);

  const onClickChangeForm = () => {
    showForm.value = true;
  };

  const onClickChangeList = () => {
    showForm.value = false;
  };
</script>

<template>
  <div class="w-full flex flex-col gap-5">
    <div class="flex bg-indigo-300 pt-2 pl-2">
      <div
        class="px-3 py-1 rounded-t-lg cursor-pointer"
        :class="showForm ? 'bg-white' : 'bg-indigo-200'"
        @click="onClickChangeForm"
      >
        入力フォーム
      </div>
      <div
        class="ml-1 px-3 py-1 rounded-t-lg cursor-pointer"
        :class="showForm ? 'bg-indigo-200' : 'bg-white'"
        @click="onClickChangeList"
      >
        一覧
      </div>
    </div>
    <Form :formMessage="formMessage" v-show="showForm" class="m-3" />
    <Table :tableMessage="tableMessage" v-show="!showForm" class="m-3" />
  </div>
</template>

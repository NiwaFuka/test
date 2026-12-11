<script setup lang="ts">
  import { ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';
  import Mypage from './Mypage.vue';

  const formMessage = '入力してください';
  const tableMessage = '一覧';

  const page = ref('form');

  const onClickChangeForm = () => {
    page.value = 'form';
  };
  const onClickChangeList = () => {
    page.value = 'list';
  };
  const onClickChangeMypage = () => {
    page.value = 'mypage';
  };
</script>

<template>
  <div class="w-full flex flex-col gap-5">
    <div class="flex bg-indigo-300 pt-2 pl-2">
      <div
        class="px-3 py-1 rounded-t-lg cursor-pointer"
        :class="page === 'form' ? 'bg-white' : 'bg-indigo-200'"
        @click="onClickChangeForm"
      >
        入力フォーム
      </div>
      <div
        class="ml-1 px-3 py-1 rounded-t-lg cursor-pointer"
        :class="page === 'list' ? 'bg-white' : 'bg-indigo-200'"
        @click="onClickChangeList"
      >
        一覧
      </div>
      <div
        class="ml-1 px-3 py-1 rounded-t-lg cursor-pointer"
        :class="page === 'mypage' ? 'bg-white' : 'bg-indigo-200'"
        @click="onClickChangeMypage"
      >
        マイページ
      </div>
    </div>
    <Form :formMessage="formMessage" v-show="page === 'form'" class="m-3" />
    <Table :tableMessage="tableMessage" v-show="page === 'list'" class="m-3" />
    <Mypage v-show="page === 'mypage'" class="m-3" />
  </div>
</template>

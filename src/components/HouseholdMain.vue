<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';
  import { useInputStore } from '@/stores/input.js';

  const inputStore = useInputStore();

  // props用ページメッセージ用変数
  const formMessage = '入力してください';
  const tableMessage = computed(() => {
    return `${inputStore.year}年${inputStore.month}月`;
  });

  // 画面表示切替処理
  // 切替フラグ
  const showForm = ref(true);
  // 切替イベントハンドラー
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
    <Table :tableMessage="tableMessage" v-show="!showForm" class="m-3" @click-date="onClickChangeForm" />
  </div>
</template>

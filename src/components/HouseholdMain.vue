<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';

  type TableData = {
    key: number;
    year: number;
    month: number;
    date: number;
    expense1: number | null;
    expense2: number | null;
  };

  // props用
  const formMessage = '入力してください';
  const date = ref(new Date(2023, 0, 1));
  const tableMessage = computed(() => {
    return `${date.value.getFullYear()}年${date.value.getMonth() + 1}月`;
  });

  // 画面表示切替処理
  const showForm = ref(true);
  const onClickChangeForm = () => {
    showForm.value = true;
  };
  const onClickChangeList = () => {
    showForm.value = false;
  };

  // 日付データの受け取り
  const receiveDate = (data: { year: number; month: number; date: number; category: number; input: number }) => {
    // 未選択（0）がある場合は更新しない
    if (!data.year || !data.month || !data.date) return;
    // Date を直接書き換えず、新しいインスタンスを代入してリアクティブに検知させる
    date.value = new Date(data.year, data.month - 1, data.date);
  };

  // テーブルの値
  const expenseList = ref<TableData[]>([]);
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
    <Form :formMessage="formMessage" v-show="showForm" class="m-3" @set-date="receiveDate" />
    <Table :tableMessage="tableMessage" :day="date" v-show="!showForm" class="m-3" />
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';
  import type { Data } from '../Data';

  // コンポーネント間受け渡し変数
  const date = ref(new Date(2023, 0, 1));
  const tableData = ref<Data[]>([]);

  // props用
  const formMessage = '入力してください';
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
  type InputData = { year: number; month: number; date: number; category: number; input: number };

  // カテゴリに対応する費用項目
  const expenseKey = (category: number) => (category === 1 ? 'expense1' : 'expense2');

  const findRow = ({ year, month, date }: InputData) =>
    tableData.value.find((item) => item.year === year && item.month === month - 1 && item.date === date);

  // 未選択（0）がないか
  const isSelected = ({ year, month, date }: InputData) => [year, month, date].every(Boolean);

  const receiveInput = (inputData: InputData) => {
    if (!isSelected(inputData)) return;

    date.value = new Date(inputData.year, inputData.month - 1, inputData.date);

    const key = expenseKey(inputData.category);
    const row = findRow(inputData);

    if (row) {
      // 既存データ更新
      row[key] = inputData.input;
    } else {
      // 新規データ登録
      tableData.value.push({
        year: inputData.year,
        month: inputData.month - 1,
        date: inputData.date,
        expense1: null,
        expense2: null,
        [key]: inputData.input,
      });
    }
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
    <Form :formMessage="formMessage" v-show="showForm" class="m-3" @set-input="receiveInput" />
    <Table :tableMessage="tableMessage" :date="date" :data="tableData" v-show="!showForm" class="m-3" />
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';
  import type { Data } from '@/types/Data.js';
  import type { InputData } from '@/types/InputData.js';

  // props用変数
  // コンポーネント間受け渡し変数
  const selectDate = ref(new Date(2023, 0, 1));
  const tableData = ref<Data[]>([]);
  const tableValue = ref<Data>({ year: 0, month: 0, date: 0, expense1: 0, expense2: 0 });
  // ページメッセージ用変数
  const formMessage = '入力してください';
  const tableMessage = computed(() => {
    return `${selectDate.value.getFullYear()}年${selectDate.value.getMonth() + 1}月`;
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

  // 既存データ検索メソッド
  const findRow = (year: number, month: number, date: number) =>
    tableData.value.find((item) => item.year === year && item.month === month - 1 && item.date === date);

  // Formの入力値受け取り処理
  // 入力年月日の未選択チェックメソッド
  const isSelected = ({ year, month, date, category }: InputData) => [year, month, date, category].every(Boolean);
  // 入力カテゴリ特定メソッド
  const expenseKey = (category: number) => (category === 1 ? 'expense1' : 'expense2');

  // Form入力値受け取りイベントハンドラー
  const receiveInput = (inputData: InputData) => {
    const { year, month, date, category, input } = inputData;

    // 未入力チェック
    if (!isSelected(inputData)) {
      alert('入力値が不正です。');
      return;
    }

    // 日付プルダウン値保存
    selectDate.value = new Date(year, month - 1, date);

    // 既存データ検索 -> データ登録/更新
    const row = findRow(inputData.year, inputData.month, inputData.date);
    const key = expenseKey(category);
    if (row) {
      row[key] = input;
    } else {
      // 新規データ登録
      tableData.value.push({
        year,
        month: month - 1,
        date,
        expense1: null,
        expense2: null,
        [key]: input,
      });
    }
    alert('追加しました。');
  };

  // Formの日付切替イベントハンドラー
  const receiveDate = ({ year, month, date }: InputData) => {
    const row = findRow(year, month, date);
    if (row) {
      tableValue.value = row;
    } else {
      tableValue.value.expense1 = 0;
      tableValue.value.expense2 = 0;
    }
  };

  // Tableの日付クリックイベントハンドラー
  const receiveRow = (row: Data) => {
    tableValue.value = row;
    onClickChangeForm();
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
    <Form
      :formMessage="formMessage"
      :tableValue="tableValue"
      v-show="showForm"
      class="m-3"
      @set-date="receiveDate"
      @set-input="receiveInput"
    />
    <Table
      :tableMessage="tableMessage"
      :date="selectDate"
      :data="tableData"
      v-show="!showForm"
      class="m-3"
      @set-date="receiveRow"
    />
  </div>
</template>

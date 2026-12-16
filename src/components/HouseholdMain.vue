<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Form from './Form.vue';
  import Table from './Table.vue';
  import type { Data } from '@/types/Data.js';
  import type { InputData } from '@/types/InputData.js';
  import { useTableStore } from '@/stores/table.js';

  const tableStore = useTableStore();

  // props用変数
  // コンポーネント間受け渡し変数
  const selectedDate = ref(new Date(2023, 0, 1));
  const tableDateValue = ref<Data>({ year: 0, month: 0, date: 0, expense1: 0, expense2: 0 });
  // ページメッセージ用変数
  const formMessage = '入力してください';
  const tableMessage = computed(() => {
    return `${selectedDate.value.getFullYear()}年${selectedDate.value.getMonth() + 1}月`;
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

  // Formの入力値受け取り処理
  // 入力年月日の未選択チェックメソッド
  const isSelected = ({ year, month, date, category }: InputData) => [year, month, date, category].every(Boolean);

  // Form入力値受け取りイベントハンドラー
  const receiveInput = (inputData: InputData) => {
    const { year, month, date, category, input } = inputData;
    // 未入力チェック
    if (!isSelected(inputData)) {
      alert('入力値が不正です。');
      return;
    }

    // 日付プルダウン値保存
    selectedDate.value = new Date(year, month - 1, date);

    // 既存データ検索 -> データ登録/更新
    tableStore.setExpenseByForm(inputData);
    alert('追加しました。');
  };

  // Formの日付切替イベントハンドラー
  const receiveDate = ({ year, month, date }: InputData) => {
    const row = tableStore.searchRow(year, month, date);
    if (row) {
      tableDateValue.value = row;
    } else {
      tableDateValue.value.expense1 = 0;
      tableDateValue.value.expense2 = 0;
    }
  };

  // Tableの日付クリックイベントハンドラー
  const receiveRow = (row: Data) => {
    tableDateValue.value = row;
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
      :tableValue="tableDateValue"
      v-show="showForm"
      class="m-3"
      @set-date="receiveDate"
      @set-input="receiveInput"
    />
    <Table :tableMessage="tableMessage" :date="selectedDate" v-show="!showForm" class="m-3" @set-date="receiveRow" />
  </div>
</template>

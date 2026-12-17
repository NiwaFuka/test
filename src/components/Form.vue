<script setup lang="ts">
  import { computed, watch } from 'vue';
  import type { Data } from '@/types/Data';
  import { useTableStore } from '@/stores/table';
  import { useInputStore } from '@/stores/input';

  const tableStore = useTableStore();
  const inputStore = useInputStore();

  defineProps<{ formMessage: string }>();

  // 日付の選択肢配列（年月の選択に連動）
  const dayOptions = computed(() => {
    const { year, month } = inputStore;

    // 年月未入力チェック
    if (!year || !month) return [];
    // 日付配列取得
    const dateCount = new Date(year, month, 0).getDate();
    const list = [];
    for (let i = 0; i < dateCount; i++) {
      list.push(i + 1);
    }
    return list;
  });

  // 月の選択変更 -> 選択済みの日が範囲外なら選び直しにする
  watch(dayOptions, (list) => {
    if (!list.includes(inputStore.date)) inputStore.setInputDate(0);
  });

  // 日付の選択変更 -> 内訳・費用を初期化
  watch([() => inputStore.year, () => inputStore.month, () => inputStore.date], () => {
    inputStore.setInit();
  });

  // カテゴリ選択 -> 現在の費用を表示
  const selectExpenseCategory = (tableValue: Data, category: number) =>
    category === 1 ? tableValue.expense1 : category === 2 ? tableValue.expense2 : 0;

  watch(
    () => inputStore.category,
    (category) => {
      const row = tableStore.searchRow(inputStore.year, inputStore.month - 1, inputStore.date);
      if (row) {
        inputStore.setInput(selectExpenseCategory(row, category));
      } else {
        inputStore.setInput(0);
      }
    }
  );

  // ボタン押下イベントハンドラー
  const submit = () => {
    const { date, category } = inputStore;
    // 未入力チェック
    if (!date || !category) {
      alert('入力値が不正です。');
      return;
    }
    // 入力値登録
    tableStore.setExpenseByForm(inputStore);
    alert('追加しました。');
  };
</script>

<template>
  <div>
    <div>
      <select v-model.number="inputStore.year">
        <option disabled value="0">年</option>
        <option>2023</option>
      </select>
      <span>/</span>
      <select v-model.number="inputStore.month">
        <option disabled value="0">月</option>
        <option v-for="i in 12">{{ i }}</option>
      </select>
      <span>/</span>
      <select v-model.number="inputStore.date">
        <option disabled value="0">日</option>
        <option v-for="j in dayOptions" :key="j">{{ j }}</option>
      </select>
      <select v-model.number="inputStore.category">
        <option disabled value="0">内訳</option>
        <option value="1">食費</option>
        <option value="2">固定費</option>
      </select>
    </div>
    <span>{{ formMessage }}</span>
    <form class="rounded-sm">
      <input
        type="number"
        class="h-8 px-1 border border-gray-500 rounded-sm w-1/4"
        v-model="inputStore.input"
        placeholder="費用"
      />
      <button class="ml-3 py-1 px-2 bg-black text-white rounded-sm" @click.prevent="submit">追加</button>
    </form>
  </div>
</template>

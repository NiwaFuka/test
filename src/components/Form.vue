<script setup lang="ts">
  import { reactive, computed, watch } from 'vue';
  import type { Data } from '@/types/Data';
  import type { InputData } from '@/types/InputData';

  const props = defineProps<{
    formMessage: string;
    tableValue: Data;
  }>();

  const emit = defineEmits<{
    // 選択された日付
    (event: 'setDate', date: InputData): void;
    // 入力費用
    (event: 'setInput', data: InputData): void;
  }>();

  // 入力用リアクティブ変数
  const inputValue = reactive<InputData>({ year: 0, month: 0, date: 0, category: 0, input: 0 });

  // 日付の選択肢表示（年月の選択に連動）
  const dates = computed(() => {
    const { year, month } = inputValue;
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

  // 内訳・費用の初期化
  const resetDetail = () => {
    inputValue.category = 0;
    inputValue.input = 0;
  };

  // propsのtableValueが変わったら入力欄に反映する
  watch(
    () => props.tableValue,
    (v) => {
      inputValue.year = v.year;
      inputValue.month = v.month + 1;
      inputValue.date = v.date;
      resetDetail();
    }
  );

  // 月の選択変更 -> 選択済みの日が範囲外なら選び直しにする
  watch(dates, (list) => {
    if (!list.includes(inputValue.date)) inputValue.date = 0;
  });

  // 日付の選択変更 -> 内訳・費用を初期化
  watch(
    () => [inputValue.year, inputValue.month, inputValue.date],
    () => {
      resetDetail();
      emit('setDate', { ...inputValue });
    }
  );

  // カテゴリ選択 -> 現在の費用を表示
  const selectExpenseCategory = (tableValue: Data, category: number) =>
    (category === 1 ? tableValue.foodExpenses : category === 2 ? tableValue.fixedExpenses : 0) || 0;

  watch(
    () => inputValue.category,
    (category) => {
      const value = props.tableValue;
      inputValue.input = selectExpenseCategory(value, category);
    }
  );

  // ボタン押下イベントハンドラー
  const submit = () => {
    emit('setInput', { ...inputValue });
  };
</script>

<template>
  <div>
    <div>
      <select v-model.number="inputValue.year">
        <option disabled value="0">年</option>
        <option>2023</option>
      </select>
      <span>/</span>
      <select v-model.number="inputValue.month">
        <option disabled value="0">月</option>
        <option v-for="i in 12">{{ i }}</option>
      </select>
      <span>/</span>
      <select v-model.number="inputValue.date">
        <option disabled value="0">日</option>
        <option v-for="j in dates" :key="j">{{ j }}</option>
      </select>
      <select v-model.number="inputValue.category">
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
        v-model="inputValue.input"
        placeholder="費用"
      />
      <button class="ml-3 py-1 px-2 bg-black text-white rounded-sm" @click.prevent="submit">追加</button>
    </form>
  </div>
</template>

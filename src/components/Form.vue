<script setup lang="ts">
  import type { Data } from '@/Data';
  import { ref, computed, watch } from 'vue';

  const props = defineProps<{
    formMessage: string;
    defaultValue: Data;
  }>();

  // 入力用リアクティブ変数
  const inputValue = ref({
    year: 0,
    month: 0,
    date: 0,
    category: 0,
    input: 0,
  });
  type FormData = typeof inputValue.value;

  // 日付の選択肢表示
  const dates = computed(() => {
    const { year, month } = inputValue.value;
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

  // 親から渡された初期値が変わったら入力欄に反映する
  watch(
    () => props.defaultValue,
    (v) => {
      inputValue.value.year = v.year;
      inputValue.value.month = v.month + 1;
      inputValue.value.date = v.date;
      inputValue.value.category = 0;
      inputValue.value.input = 0;
    }
  );
  // 日付の選択が変わったら内訳・費用を初期化
  watch(
    () => [inputValue.value.year, inputValue.value.month, inputValue.value.date],
    () => {
      inputValue.value.category = 0;
      inputValue.value.input = 0;
    }
  );

  // カテゴリ選択が変わったら、クリックした日と同じ日付の場合のみ現在の費用を表示
  const isSameDay = (f: FormData, d: Data) => f.year === d.year && f.month === d.month + 1 && f.date === d.date;
  const expenseOf = (d: Data, c: number) => (c === 1 ? d.expense1 : c === 2 ? d.expense2 : 0) || 0;
  watch(
    () => inputValue.value.category,
    (c) => {
      const d = props.defaultValue;
      inputValue.value.input = isSameDay(inputValue.value, d) ? expenseOf(d, c) : 0;
    }
  );

  // 月を変えたとき、選択済みの日が範囲外なら選び直しにする
  watch(dates, (list) => {
    if (!list.includes(inputValue.value.date)) inputValue.value.date = 0;
  });

  // 親コンポーネントへの入力値出力メソッド
  const emit = defineEmits<{
    (event: 'setInput', data: FormData): void;
  }>();

  // ボタン押下イベントハンドラー
  const submit = () => {
    emit('setInput', { ...inputValue.value });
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

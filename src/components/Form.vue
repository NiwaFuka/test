<script setup lang="ts">
  import { ref, computed, watch } from 'vue';

  defineProps<{
    formMessage: string;
  }>();

  // 入力用リアクティブ変数
  const form = ref({
    year: 0,
    month: 0,
    date: 0,
    category: 0,
    input: 0,
  });
  type FormData = typeof form.value;

  // 日付の選択肢表示
  const dates = computed(({ year, month }: FormData) => {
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

  // 月を変えたとき、選択済みの日が範囲外なら選び直しにする
  watch(dates, (list) => {
    if (!list.includes(form.value.date)) form.value.date = 0;
  });

  // 親コンポーネントへの入力値出力メソッド
  const emit = defineEmits<{
    (event: 'setInput', data: FormData): void;
  }>();

  // ボタン押下イベントハンドラー
  const submit = () => {
    emit('setInput', { ...form.value });
    alert('追加しました。');
  };
</script>

<template>
  <div>
    <div>
      <select v-model.number="form.year">
        <option disabled value="0">年</option>
        <option>2023</option>
      </select>
      <span>/</span>
      <select v-model.number="form.month">
        <option disabled value="0">月</option>
        <option v-for="i in 12">{{ i }}</option>
      </select>
      <span>/</span>
      <select v-model.number="form.date">
        <option disabled value="0">日</option>
        <option v-for="j in dates" :key="j">{{ j }}</option>
      </select>
      <select v-model.number="form.category">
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
        v-model="form.input"
        placeholder="費用"
      />
      <button class="ml-3 py-1 px-2 bg-black text-white rounded-sm" @click.prevent="submit">追加</button>
    </form>
  </div>
</template>

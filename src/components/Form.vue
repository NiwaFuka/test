<script setup lang="ts">
  import { ref, computed, watch } from 'vue';

  const props = defineProps<{
    formMessage: string;
  }>();

  // 日付のリアクティブ変数
  const year = ref(0);
  const month = ref(0);
  const date = ref(0);
  const category = ref(0);
  const input = ref(0);

  // 一か月の日付取得メソッド
  const getAllday = (year: number, month: number): Date[] => {
    const date = new Date(year, month, 1);
    const dates = [];

    while (date.getMonth() == month) {
      dates.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }

    return dates;
  };

  // 日付の選択肢表示
  const dates = computed(() => {
    if (!year.value || !month.value) return [];
    return getAllday(year.value, month.value - 1).map((d) => d.getDate());
  });

  // 月を変えたとき、選択済みの日が範囲外なら選び直しにする
  watch(dates, (list) => {
    if (!list.includes(date.value)) date.value = 0;
  });

  // 親コンポーネントへの出力（日付）
  const emit = defineEmits<{
    (
      event: 'setDate',
      data: {
        year: number;
        month: number;
        date: number;
        category: number;
        input: number;
      }
    ): void;
  }>();

  // ボタン押下処理
  const submit = () => {
    emit('setDate', {
      year: year.value,
      month: month.value,
      date: date.value,
      category: category.value,
      input: input.value,
    });
  };
</script>

<template>
  <div>
    <div>
      <select v-model.number="year">
        <option disabled value="0">年</option>
        <option>2023</option>
      </select>
      <span>/</span>
      <select v-model.number="month">
        <option disabled value="0">月</option>
        <option v-for="i in 12">{{ i }}</option>
      </select>
      <span>/</span>
      <select v-model.number="date">
        <option disabled value="0">日</option>
        <option v-for="j in dates" :key="j">{{ j }}</option>
      </select>
      <select v-model.number="category">
        <option disabled value="0">内訳</option>
        <option value="1">食費</option>
        <option value="2">固定費</option>
      </select>
    </div>
    <span>{{ props.formMessage }}</span>
    <form class="rounded-sm">
      <input
        type="number"
        class="h-8 px-1 border border-gray-500 rounded-sm w-1/4"
        v-model="input"
        placeholder="費用"
      />
      <button class="ml-3 py-1 px-2 bg-black text-white rounded-sm" @click.prevent="submit">追加</button>
    </form>
  </div>
</template>

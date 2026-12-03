<script lang="ts">
  import { defineComponent, ref, computed, watch } from 'vue';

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

  export default defineComponent({
    props: {
      formMessage: {
        type: String,
        required: true,
      },
    },
    setup() {
      //
      const year = ref('');
      const month = ref('');
      const date = ref('');
      const category = ref('');
      const input = ref('');

      // 日付の選択肢表示
      const dates = computed(() => {
        if (!year.value || !month.value) return [];
        return getAllday(Number(year.value), Number(month.value) - 1).map((d) => d.getDate());
      });

      // 月を変えたとき、選択済みの日が範囲外なら選び直しにする
      watch(dates, (list) => {
        if (!list.includes(Number(date.value))) date.value = '';
      });

      return {
        year,
        month,
        date,
        category,
        dates,
        input,
      };
    },
  });
</script>

<template>
  <div>
    <div>
      <select v-model="year">
        <option value="">年</option>
        <option>2023</option>
      </select>
      <span>/</span>
      <select v-model="month">
        <option value="">月</option>
        <option v-for="i in 12">{{ i }}</option>
      </select>
      <span>/</span>
      <select v-model="date">
        <option value="">日</option>
        <option v-for="j in dates" :key="j">{{ j }}</option>
      </select>
      <select v-model="category">
        <option disabled value="">内訳</option>
        <option>食費</option>
        <option>固定費</option>
      </select>
    </div>
    <span>{{ formMessage }}</span>
    <form class="rounded-sm">
      <input
        type="number"
        class="h-8 px-1 border border-gray-500 rounded-sm w-1/4"
        v-model="input"
        placeholder="費用"
      />
      <button class="ml-3 py-1 px-2 bg-black text-white rounded-sm">追加</button>
    </form>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import type { Data } from '../Data';

  const props = defineProps<{
    tableMessage: string;
    date: Date;
    data: Data[];
  }>();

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

  // 曜日取得メソッド
  const getDayOfWeek = (date: Date): string => {
    const day = date.getDay();
    const weekItems = ['日', '月', '火', '水', '木', '金', '土'];
    return weekItems[day];
  };

  // 画面処理
  // props.day に追従して表示用の配列を作成
  const dates = computed(() =>
    getAllday(props.date.getFullYear(), props.date.getMonth()).map((d, i) => {
      const row = props.data.find(
        (item) => item.year === d.getFullYear() && item.month === d.getMonth() && item.date === d.getDate()
      );

      if (row) {
        return {
          key: i,
          year: d.getFullYear(),
          month: d.getMonth(),
          date: d.getDate(),
          dayName: getDayOfWeek(d),
          expense1: row.expense1,
          expense2: row.expense2,
        };
      } else {
        return {
          key: i,
          year: d.getFullYear(),
          month: d.getMonth(),
          date: d.getDate(),
          dayName: getDayOfWeek(d),
          expense1: null,
          expense2: null,
        };
      }
    })
  );
</script>

<template>
  <div>
    <span class="font-semibold text-lg">{{ props.tableMessage }}</span>
    <div>
      <table class="w-full border-collapse">
        <thead class="bg-gray-200">
          <tr>
            <th class="border">日付</th>
            <th class="border">曜日</th>
            <th class="border">食費</th>
            <th class="border">固定費</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="i in dates"
            :key="i.key"
            :class="{ 'bg-red-100': i.dayName == '日', 'bg-blue-100': i.dayName == '土' }"
          >
            <td class="border">{{ i.date }}</td>
            <td class="border">{{ i.dayName }}</td>
            <td class="border">{{ i.expense1 }}</td>
            <td class="border">{{ i.expense2 }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

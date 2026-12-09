<script setup lang="ts">
  import { computed } from 'vue';
  import type { Data } from '../Data';

  const props = defineProps<{
    tableMessage: string;
    date: Date;
    data: Data[];
  }>();

  // 表示行データ型
  type rowData = {
    key: number;
    year: number;
    month: number;
    date: number;
    dayName: string;
    expense1: number | null;
    expense2: number | null;
  };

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

  // 画面処理（propsの更新に連動）
  const dates = computed(() =>
    getAllday(props.date.getFullYear(), props.date.getMonth()).map((list, i) => {
      const row = props.data.find(
        (item) => item.year === list.getFullYear() && item.month === list.getMonth() && item.date === list.getDate()
      );

      if (row) {
        return {
          key: i,
          year: list.getFullYear(),
          month: list.getMonth(),
          date: list.getDate(),
          dayName: getDayOfWeek(list),
          expense1: row.expense1,
          expense2: row.expense2,
        };
      } else {
        return {
          key: i,
          year: list.getFullYear(),
          month: list.getMonth(),
          date: list.getDate(),
          dayName: getDayOfWeek(list),
          expense1: null,
          expense2: null,
        };
      }
    })
  );

  // 親コンポーネントへの出力メソッド
  const emit = defineEmits<{
    (event: 'setDate', row: Data): void;
  }>();

  const onClickDate = (row: rowData) => {
    const emitData: Data = {
      year: row.year,
      month: row.month,
      date: row.date,
      expense1: row.expense1,
      expense2: row.expense2,
    };
    emit('setDate', emitData);
  };
</script>

<template>
  <div>
    <span class="font-semibold text-lg">{{ tableMessage }}</span>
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
            <td class="border">
              <button class="text-blue-800 underline" @click.prevent="onClickDate(i)">{{ i.date }}</button>
            </td>
            <td class="border">{{ i.dayName }}</td>
            <td class="border">{{ i.expense1 }}</td>
            <td class="border">{{ i.expense2 }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

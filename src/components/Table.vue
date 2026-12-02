<script lang="ts">
  import { defineComponent, ref } from 'vue';

  // テーブルのデータ型
  type Data = {
    key: number;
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

  export default defineComponent({
    props: {
      tableMessage: {
        type: String,
        required: true,
      },
      today: {
        type: Date,
        required: true,
      },
    },
    setup(props) {
      const day = props.today;
      const monthList = getAllday(day.getFullYear(), day.getMonth());

      const dates = ref<Data[]>([]);

      for (let i = 0; i < monthList.length; i++) {
        const dayNameStr = getDayOfWeek(monthList[i]);
        const data: Data = {
          key: i,
          date: monthList[i].getDate(),
          dayName: dayNameStr,
          expense1: null,
          expense2: null,
        };

        dates.value.push(data);
      }

      return {
        dates,
      };
    },
  });
</script>

<template>
  <div>
    <span class="font-semibold">{{ tableMessage }}</span>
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

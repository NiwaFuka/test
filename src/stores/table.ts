import type { Data } from '@/types/Data';
import type { InputData } from '@/types/InputData';
import { defineStore } from 'pinia';
import { useInputStore } from './input';

export const useTableStore = defineStore('table', {
  state: () => ({
    dates: [] as Data[],
  }),

  getters: {
    // 既存データ検索
    searchRow: (state) => (year: number, month: number, date: number) =>
      state.dates.find((item) => item.year === year && item.month === month && item.date === date),
  },

  actions: {
    // Form入力値の反映
    setExpenseByForm(inputData: InputData) {
      const { year, month, date, input } = inputData;
      const inputStore = useInputStore();

      const row = this.searchRow(year, month - 1, date);
      const key = inputStore.getCategory;
      if (key === null) return;

      if (row) {
        row[key] = input;
      } else {
        this.dates.push({
          year,
          month: month - 1,
          date,
          expense1: 0,
          expense2: 0,
          [key]: input,
        });
      }
    },
  },
});

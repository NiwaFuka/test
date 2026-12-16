import type { Data } from '@/types/Data';
import type { InputData } from '@/types/InputData';
import { defineStore } from 'pinia';

export const useTableStore = defineStore('table', {
  state: () => ({
    dates: [] as Data[],
  }),

  getters: {
    // 既存データ検索
    searchRow: (state) => (year: number, month: number, date: number) =>
      state.dates.find((item) => item.year === year && item.month === month - 1 && item.date === date),
    // 費用検索
  },

  actions: {
    // Form入力値の反映
    setExpenseByForm(inputData: InputData) {
      const { year, month, date, category, input } = inputData;
      const row = this.searchRow(year, month - 1, date);
      const key = category === 1 ? 'expense1' : 'expense2';
      if (row) {
        row[key] = input;
      } else {
        this.dates = [
          ...this.dates,
          {
            year,
            month: month - 1,
            date,
            expense1: 0,
            expense2: 0,
            [key]: input,
          },
        ];
      }
    },
  },
});

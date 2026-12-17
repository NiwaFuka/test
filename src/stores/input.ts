import { defineStore } from 'pinia';

export const useInputStore = defineStore('input', {
  state: () => ({ year: 2023, month: 1, date: 0, category: 0, input: 0 }),

  actions: {
    setInputYMD(year: number, month: number, date: number) {
      this.year = year;
      this.month = month;
      this.date = date;
    },
    setInputDate(date: number) {
      this.date = date;
    },
    setInputCategory(category: number) {
      this.category = category;
    },
    setInput(input: number) {
      this.input = input;
    },
    setInit() {
      this.category = 0;
      this.input = 0;
    },
  },
});

import { defineStore } from 'pinia';

export const useInputStore = defineStore('input', {
  state: () => ({ year: 2023, month: 1, date: 0, category: 0, input: 0 }),

  getters: {
    getCategory: (state) => {
      const key = state.category === 1 ? 'expense1' : state.category === 2 ? 'expense2' : null;
      return key;
    },
  },

  actions: {
    setInputYMD(year: number, month: number, date: number) {
      this.year = year;
      this.month = month;
      this.date = date;
    },
    setInputDate(date: number) {
      this.date = date;
    },
    setInput(input: number) {
      this.input = input;
    },
    resetInit() {
      this.category = 0;
      this.input = 0;
    },
  },
});

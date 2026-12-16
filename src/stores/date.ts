import { defineStore } from 'pinia';

export const useInputStore = defineStore('input', {
  state: () => ({ year: 0, month: 0, date: 0, category: 0, input: 0 }),

  getters: {},

  actions: {
    setInputDate(date: number) {
      this.date = date;
    },
    setInputCategory(category: number) {
      this.category = category;
    },
    setInput(input: number) {
      this.input = input;
    },
  },
});

import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './index.css';

import Main from './components/HouseholdMain.vue';

import './assets/main.css';

const app = createApp(Main);

app.use(createPinia());

app.mount('#app');

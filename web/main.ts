import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from '../src/App.vue';

import '@m3e/web/all';
import '../src/assets/index.web.css';

// App.vue 直接使用 Pinia store，网页端入口同样要先安装 Pinia 再挂载
const app = createApp(App);
app.use(createPinia());
app.mount('#root');

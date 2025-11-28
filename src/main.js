import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import JsonEditorVue from 'json-editor-vue3'
const app = createApp(App)
app.use(router).use(JsonEditorVue).use(createPinia())
app.mount('#app')

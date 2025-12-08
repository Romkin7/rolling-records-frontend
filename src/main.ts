import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
// Vue App
import App from './App.vue'
// Plugins
// Vuetify
import 'vuetify/styles'
import vuetify from './plugins/vuetify'

const pinia = createPinia()

createApp(App).use(pinia).use(router).use(vuetify).mount('#app')

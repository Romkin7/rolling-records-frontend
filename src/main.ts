import { createApp } from 'vue'
import router from './router'
// Vue App
import App from './App.vue'
// Plugins
// Vuetify
import 'vuetify/styles'
import vuetify from './plugins/vuetify'

createApp(App).use(router).use(vuetify).mount('#app')

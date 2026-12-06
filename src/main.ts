import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// Pinia é uma biblioteca de gerenciamento de estado para Vue.js, semelhante ao Vuex, mas com uma API mais simples e moderna. Ele é usado para gerenciar o estado global da aplicação, permitindo que os componentes compartilhem dados e reatividade de forma eficiente.


import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

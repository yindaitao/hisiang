import Vue from 'vue'
import App from './App'

import pageHead from './components/page-head.vue'
import pageFoot from './components/page-foot.vue'

import store from './store'

/* ColorUI */
import basics from './components/basics/home.vue'
Vue.component('basics',basics)

import components from './components/component/home.vue'
Vue.component('components',components)

import custom from './components/custom/custom.vue'
Vue.component('custom',custom)

/*图标插件*/
// 图表组件
import faicon from './components/fa-icon/fa-icon.vue'

/* 图标插件 */
Vue.component('faicon', faicon)

/* 请求地址 */
import website from './common/webapi.js'
Vue.prototype.$webapi = website

/* 基础数据 */
import basemodel from './common/mbmodel.js'
Vue.prototype.$basemodel=basemodel

/* 基础服务 */
import mbservices from './common/mbservices.js'
Vue.prototype.$mbservices = mbservices


Vue.config.productionTip = false

Vue.prototype.$store = store
Vue.prototype.$backgroundAudioData = {
	playing: false,
	playTime: 0,
	formatedPlayTime: '00:00:00'
}

Vue.component('page-head', pageHead)
Vue.component('page-foot', pageFoot)


App.mpType = 'app'

const app = new Vue({
	store,
	...App
})
app.$mount()

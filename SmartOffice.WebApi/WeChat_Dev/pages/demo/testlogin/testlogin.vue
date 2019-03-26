<template>
	<view>
		<!-- <div id="app">
			<input v-model="newAddText" placeholder="请输入要添加的内容" />
			<button @click='addNewList'>添加</button>
			<ul>
				<li v-for='(list,index) in lists' v-bind:key='list.id' v-bind:title='list.title' v-on:remove='lists.splice(index,1)'>
					{{list.title}}
				</li>
			</ul>
		</div> -->
		<thispont></thispont>
	</view>
</template>

<script>
	import thispont from '@/components/uni-tree-view.vue'
	export default {
		data() {
			return {
				newAddText: '',
				lists: [{
						id: 1,
						title: '手机号码'
					},
					{
						id: 2,
						title: 'qq号'
					},
					{
						id: 3,
						title: '姓名'
					},
				],
				nextTodoId: 4
			};
		},
		components: {
			thispont
		},
		methods: {
			addNewList: function() {
				this.lists.push({
					id: this.nextTodoId++,
					title: this.newAddText
				})
				this.newAddText = ''
			}
		}
	}
</script>

<style>

</style>

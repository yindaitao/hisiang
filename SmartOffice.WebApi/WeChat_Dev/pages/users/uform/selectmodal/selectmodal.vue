<template>
	<view>
		<orgMultiSelect :isShow="true" @okSelect="okSelect"></orgMultiSelect>
	</view>
</template>

<script>
	import thispont from '@/components/uni-tree-view.vue'
	import orgcheckgroup from '@/components/mutil-checkbox-org.vue'
	import orgMultiSelect from '@/components/uni-org-multiselect.vue'
	// import cmdToolBar from "@/components/cmd-tool-bar/cmd-tool-bar.vue"
	// import xdNavBar from "@/components/glance-SlideNavTabBar/glance-SlideNavTabBar.vue"
	export default {
		data() {
			return {
				bardata:[{textcontent:'爆款爆款'},{textcontent:'包邮'},{textcontent:'3折'},{textcontent:'2人团'}],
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
			thispont,
			orgcheckgroup,
			orgMultiSelect
		},
		methods: {
			okSelect(e){
				console.log("组件返回了")
			},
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

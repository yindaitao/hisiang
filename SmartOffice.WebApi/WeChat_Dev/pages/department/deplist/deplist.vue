<template>
	<view>
		<unitree ref="unitree" @trigger1="trigger1" @trigger2="trigger2" :TreeData="orgTreeList"></unitree>
	</view>
</template>

<script>
	import unitree from '@/components/uni-tree-view.vue';
	export default {
		data() {
			return {
				hascontpanel: false,
				pattern: {
					color: '#7A7E83',
					backgroundColor: '#fff',
					selectedColor: '#007AFF',
					buttonColor: "#007AFF"
				},
				horizontal: 'left',
				vertical: 'bottom',
				direction: 'horizontal',
				content: [],
				options: [{
					text: '编辑',
					style: {
						backgroundColor: '#007aff'
					}
				}, {
					text: '删除',
					style: {
						backgroundColor: '#dd524d'
					}
				}],
				orgTreeList: [],
				userInfo: {}
			}
		},
		components: {
			unitree
		},
		methods: {
			trigger1(e) {
				var _this=this;
				var param = JSON.stringify(e.item);
				if (e.index === 0) {
					uni.navigateTo({
						url: "/pages/department/depform/depform?param=" + param+"&flag=add"
					})
				}
				if (e.index === 1) {
					//return false;
					uni.navigateTo({
						url: "/pages/department/depform/depform?param=" + param+"&flag=modify"
					})
				}
				if (e.index === 2) {
					uni.showModal({
						title:'操作提示',
						content:'确定要删除选中对象?',
						success:function(_e){
							if(_e.confirm){
								var userinfo=JSON.parse(uni.getStorageSync('JSUserInfo').User);
								var ajaxJson={};
								_this.$mbservices.Request(_this.$webapi.deleteOrg,"POST",e.item.code,function(ret){
									console.log(ret);
								},function(ret){
									console.log(ret);
								})
							}
						}
					})
				}
			},
			trigger2(e) {
				var _this=this;
				var param = JSON.stringify(e.item);
				/* if (e.index === 0) {
					uni.navigateTo({
						url: "/pages/department/depform/depform?param=" + param+"&flag=add"
					})
				} */
				if (e.index === 0) {
					//return false;
					uni.navigateTo({
						url: "/pages/department/depform/depform?param=" + param+"&flag=modify"
					})
				}
				if (e.index === 1) {
					uni.showModal({
						title:'操作提示',
						content:'确定要删除选中对象?',
						success:function(_e){
							if(_e.confirm){
								var userinfo=JSON.parse(uni.getStorageSync('JSUserInfo').User);
								var ajaxJson={};
								_this.$mbservices.Request(_this.$webapi.deleteOrg,"POST",e.item.code,function(ret){
									console.log(ret);
								},function(ret){
									console.log(ret);
								})
							}
						}
					})
				}
			},
			foreachList(list) {
				var _this = this;
				list.forEach((item) => {
					item.cellactive = "";
					item.isCollsp = false;
					item.leftIcon = "arrowright";
					item.hasChild = item.children.length > 0 ? true : false;
					item.ischecked = false;
					if (item.children.length > 0) {
						_this.foreachList(item.children);
					}
				});
			},
		},
		onReady: function(e) {
			this.$refs.unitree.ShowView();
		},
		onLoad: function(e) {
			var _this = this;
			this.$basemodel.downLoadSaveOrgTreeList(function(result) {
				console.log('deplist onload');
				console.log(result);
				if (!result) {
					uni.showModal({
						title: '操作提示',
						content: '获取组织架构失败，请假查网络'
					});
					return false;
				}
				var list = result;
				_this.foreachList(list);
				_this.orgTreeList = list;
			});
		}
	}
</script>
<style>
	page {
		background-color: #fff;
		width: 100%;
	}
</style>
<style scoped>
	@import './index';
	@import '../../../common/lrmui.min.css';
</style>

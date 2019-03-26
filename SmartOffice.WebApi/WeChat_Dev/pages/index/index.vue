<template>
	<view>
		<view class="uni-list">
			<block v-for="(list,index) in dataList" :key="index">
				<view class="uni-list-cell" hover-class="uni-list-cell-hover">
					<view class="uni-triplex-row" @click="itemClick(list)">
						<view class="uni-triplex-left">
							<text class="uni-title uni-ellipsis">{{list.author}}&nbsp;&nbsp;{{list.typetext}}</text>
							<text class="uni-h5">{{list.datetimes}}-{{list.datetimee}}</text>
							<text class="uni-text">{{list.datetimelength}}</text>
							<text class="uni-text-small uni-ellipsis">{{list.reason}}</text>
						</view>
						<view class="uni-triplex-right">
							<!-- <text class="uni-tag uni-tag-danger">{{list.status}}</text> -->
							<view class="tag-view">
								<uni-tag :text="list.status" type="success" size="small"></uni-tag>
							</view>
						</view>
					</view>
				</view>
			</block>
			<!-- <div class="lr-list-addbtn" id="crm_crmorder_btn" @tap="">
				<i>增</i>
			</div> -->
		</view>
		<!-- <view class="lr-list-addbtn" >
			<i @click="addWorkOrder">增</i>
		</view> -->
		<uni-fab :hasontent="true" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical" :direction="direction"
		 @trigger="trigger"></uni-fab>
	</view>

</template>
<script>
	import uniTag from '@/components/uni-tag.vue';
	import uniIcon from '@/components/uni-icon.vue';
	import uniFab from '@/components/uni-fab/uni-fab.vue';
	export default {
		components: {
			uniTag,
			uniIcon,
			uniFab
		},
		data() {
			return {
				horizontal: 'left',
				vertical: 'bottom',
				direction: 'horizontal',
				pattern: {
					color: '#7A7E83',
					backgroundColor: '#fff',
					selectedColor: '#007AFF',
					buttonColor: "#007AFF"
				},
				content: [{
						iconPath: '/static/component.png',
						selectedIconPath: '/static/componentHL.png',
						text: '添加',
						active: false
					},
					{
						iconPath: '/static/api.png',
						selectedIconPath: '/static/apiHL.png',
						text: 'API',
						active: false
					},
					{
						iconPath: '/static/template.png',
						selectedIconPath: '/static/templateHL.png',
						text: '模版',
						active: false
					}
				],
				//title: 'tag',
				type: 'default',
				inverted: false,
				dataList: [{
						id: 1,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 1,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 2,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 3,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 4,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 5,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 6,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 7,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 8,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 9,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 10,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 11,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 12,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 13,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 14,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 15,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 16,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 17,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 18,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 19,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 20,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 21,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
					{
						id: 22,
						title: "请假申请",
						author: "张三",
						datetimes: "2019-02-11 15:10:00",
						datetimee: "2019-02-15 16:15:00",
						datetimelength: "5天11小时",
						reason: "请假回家收麦子",
						typeid: 1,
						typetext: "事假",
						status: "未审核"
					},
				]
			};
		},
		onNavigationBarButtonTap(e) {
			uni.navigateTo({
				url: "/pages/workorder/woform/woform"
			})
			//			console.log(e);
			// 			uni.showToast({
			// 				title: e.index === 0 ? "你点了分享按钮" : "你点了收藏按钮",
			// 				icon: "none"
			// 			})
		},
		methods: {

			itemClick(e) {
				console.log(e);
				uni.navigateTo({
					url: "/pages/workorder/wodetail/wodetail?data=" + encodeURIComponent(JSON.stringify(e))
				})
			},
			addWorkOrder() {
				uni.navigateTo({
					url: "/pages/workorder/woform/woform"
				})
			},
			trigger(e) {
				console.log(e);
				this.content[e.index].active = !e.item.active;
				if (e.item.text === "添加") {
					uni.navigateTo({
						url: "/pages/workorder/woform/woform"
					})
				} else {
					uni.showModal({
						title: '提示',
						content: `您${this.content[e.index].active?'选中了':'取消了'}${e.item.text}`,
						success: function(res) {
							if (res.confirm) {
								console.log('用户点击确定');
							} else if (res.cancel) {
								console.log('用户点击取消');
							}
						}
					});
				}
			}
		}
	}
</script>

<style>
	.lr-list-addbtn {
		position: absolute;
		bottom: 10px;
		right: 10px;
		height: 40px;
		width: 40px;
		color: #fff;
		border-radius: 50%;
		background-color: #488aff;
		text-align: center;
		line-height: 40px;
		z-index: 1000;
	}

	.lr-list-addbtn>i {
		font-size: 24px;
	}
</style>

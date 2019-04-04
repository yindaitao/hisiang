<template>
	<view>
		<!-- style="word-spacing: inherit;" src="/static/componentBg.png"-->
		<swiper indicator-dots="true" class="flex-wrap response" style="min-height: 243px;">
			<swiper-item v-for="(img,key) in imgUrls" :key="key" class="flex-wrap response">
				<image :src="img" mode="widthFix" class="response" />
			</swiper-item>
		</swiper>


		<!-- <image src="/static/componentBg.png" mode="widthFix" class="response" /> -->
		<view class="cu-list grid" :class="['col-' + gridCol,gridBorder?'':'no-border']">
			<view :id="item.id" class="cu-item" v-for="(item,index) in iconList" :key="index" @click="itemClick">
				<view :class="['icon-' + item.icon,'text-' + item.color]">
					<view class="cu-tag badge" v-if="item.badge!=0">
						<block v-if="item.badge!=1">{{item.badge>99?'99+':item.badge}}</block>
					</view>
				</view>
				<text>{{item.name}}</text>
			</view>
		</view>
		<!-- <div class="lr-workspace-page">
			<div class="head">
				<swiper indicator-dots="true">
					<swiper-item v-for="(img,key) in imgUrls" :key="key">
						<image :src="img" style="height: 150px;width: 100%;" />
					</swiper-item>
				</swiper>
			</div>
			<div class="appbox">
				<div id="leaveApp" class="appitem appitem2" data-value="c6b9f5f1-4b7a-4ebf-9e85-eea45a96dc6b" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe6a3;</i></div> <span>请假申请</span>
				</div>
				<div id="costReim" class="appitem appitem2" data-value="df966d1d-39e9-43e3-9c49-2e9a1790ff75" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe623;</i></div> <span>费用报销</span>
				</div>
				<div id="costApp" class="appitem appitem2" data-value="eb0e089c-d168-4a0b-962d-87bbc77415ab" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe623;</i></div> <span>费用申请</span>
				</div>
				<div id="payApp" class="appitem appitem2" data-value="49b3860f-a2ec-4677-b863-fb611604c477" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe602;</i></div> <span>付费申请</span>
				</div>
				<div id="ReseFundApp" class="appitem appitem2" data-value="a4687e41-7129-46fb-ad63-74ed364cde8e" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe621;</i></div> <span>备用金申请</span>
				</div>
				<div id="login" class="appitem appitem2" data-value="7c8a4d22-dbae-4f74-b644-e3ff25dc0890" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe630;</i></div> <span>登录页</span>
				</div>
				<div id="userlist" class="appitem appitem2" data-value="36c5e09a-8068-461e-97be-fc6c62599ec6" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe630;</i></div> <span>用户管理</span>
				</div>
				<div id="deplist" class="appitem appitem2" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe630;</i></div><span>部门管理</span>
				</div>
				<div id="tasklist" class="appitem appitem2" @tap="itemClick">
					<div><i class="eosfont" style="color:#FFFFFF;font-weight: lighter;">&#xe630;</i></div><span>待办任务</span>
				</div>
				<div id="test" class="appitem appitem2" @tap="itemClick">
					<div><i class="eosfont" style="color:#666666;">&#xe630;</i></div><span>全选测试</span>
				</div>
			</div>
		</div> -->
	</view>
</template>

<script>
	import uniIcon from '../../../components/uni-icon.vue';
	export default {
		comments: {
			uniIcon
		},
		data() {
			return {
				iconList: [{
						id: 'leaveApp',
						icon: 'messagefill',
						color: 'red',
						badge: 120,
						name: '请假申请'
					}, {
						id: 'costReim',
						icon: 'moneybagfill',
						color: 'orange',
						badge: 1,
						name: '费用报销'
					}, {
						id: 'costApp',
						icon: 'rechargefill',
						color: 'yellow',
						badge: 0,
						name: '费用申请'
					}, {
						id: 'payApp',
						icon: 'brandfill',
						color: 'olive',
						badge: 22,
						name: '付费申请'
					}, {
						id: 'ReseFundApp',
						icon: 'goodsfill',
						color: 'cyan',
						badge: 0,
						name: '备金申请'
					}, {
						id: 'userlist',
						icon: 'group_fill',
						color: 'blue',
						badge: 0,
						name: '用户管理'
					}, {
						id: 'deplist',
						icon: 'taoxiaopu',
						color: 'purple',
						badge: 0,
						name: '部门管理'
					}, {
						id: 'tasklist',
						icon: 'noticefill',
						color: 'mauve',
						badge: 88,
						name: '待办任务'
					},
					{
						id: 'histasklist',
						icon: 'circlefill',
						color: 'green',
						badge: 0,
						name: '已办任务'
					}
					/* , {
						icon: 'commandfill',
						color: 'purple',
						badge: 0,
						name: '问答'
					}, {
						icon: 'brandfill',
						color: 'mauve',
						badge: 0,
						name: '版权'
					}, */
				],
				gridCol: 3,
				gridBorder: false,
				title: '这是段描述性的文字',
				grids: ["../../../static/sp.png", "../../../static/c2.png", "../../../static/c3.png",
					"../../../static/c4.png", "../../../static/c5.png", "../../../static/c6.png",
					"../../../static/c7.png", "../../../static/c8.png", "../../../static/c9.png"
				],
				imgUrls: [
					"../../../static/componentBg.png",
					"../../../static/BasicsBg.png",
					"../../../static/shuijiao.jpg"
				],
				grids1: [{
						id: 1,
						text: "请假",
						url: "../../../static/sp.png"
					},
					{
						id: 2,
						text: "",
						url: "../../../static/c2.png"
					},
					{
						id: 3,
						text: "",
						url: "../../../static/c3.png"
					},
					{
						id: 4,
						text: "",
						url: "../../../static/c4.png"
					},
					{
						id: 5,
						text: "",
						url: "../../../static/c5.png"
					}
				]
			};
		},
		methods: {

			itemClick(e) {
				switch (e.currentTarget.id) {
					case "leaveApp":
						uni.navigateTo({
							url: "/pages/workorder/wolist/wolist",
							title: "待处理列表"
						})
						break;
					case "costReim":
						uni.navigateTo({
							url: "/pages/costReim/list/list",
							title: "费用报销"
						})
						break;
					case "costApp":
						uni.navigateTo({
							url: "/pages/costApp/caform/caform",
							title: "费用申请"
						})
						break;
					case "payApp":
						uni.navigateTo({
							url: "/pages/payApp/paform/paform",
							title: "付费申请"
						})
						break;
					case "ReseFundApp":
						uni.navigateTo({
							url: "/pages/ReseFund/rfform/rfform",
							title: "备用金申请"
						})
						break;
					case "userlist":
						uni.navigateTo({
							url: "/pages/users/ulist/ulist",
							title: "用户管理"
						})
						break;
					case "deplist":
						uni.navigateTo({
							url: "/pages/department/deplist/deplist",
							title: "部门管理"
						})
						break;
					case "login":
						uni.navigateTo({
							url: "/pages/login/login",
							title: "登录"
						})
						break;
					case "test":
						// 						uni.clearStorageSync("JSUserInfo");
						// 						console.log("ok   数据已清除");
						// 						console.log(uni.getStorageInfoSync('JSUserInfo'));
						// 						return false;
						uni.navigateTo({
							url: "/pages/department/depform/multiModal",
							title: "全选测试"
						})
						break;
					case "tasklist":
						uni.navigateTo({
							url: '/pages/task/tasklist/tasklist'
						})
						break;
					case "histasklist":
						uni.navigateTo({
							url: '/pages/histask/histasklist/histasklist'
						})
						break;
				}
			}
		},
		onLoad: function(e) {
			this.$mbservices.validateAccessToken("JSUserInfo", function(result) {
				if (!result.retStatus) {
					uni.reLaunch({
						url: '/pages/login/login'
					});
				}
			});

		}
	}
</script>

<style>
	.lr-workspace-header {
		padding: 6px 40px;
	}

	.lr-workspace-header .scanner {
		position: absolute;
		top: 10px;
		left: 10px;
		color: #fff;
	}

	.lr-workspace-header .scanner .iconfont {
		font-size: 20px;
		font-weight: 100;
	}

	.lr-workspace-header .searchBox {
		position: relative;
		width: 100%;
		height: 100%;
		background-color: #0C86D8;
	}

	.lr-workspace-header .searchBox i {
		position: absolute;
		top: 8px;
		left: 10px;
		color: #fff;
		z-index: 1;
		font-size: 12px;
	}

	.lr-workspace-header .searchBox .search {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 3px;
		line-height: 30px;
		font-size: 14px;
		background-color: #3d9ee0;
		padding-left: 30px;
		color: #fff;
	}



	.lr-workspace-header .message {
		position: absolute;
		top: 10px;
		right: 10px;
		color: #fff;
	}

	.lr-workspace-header .message .iconfont {
		font-size: 22px;
		font-weight: 100;
	}

	.lr-workspace-page {
		position: relative;
		width: 100%;
		height: 100%;
		padding-top: 210px;
		overflow-wrap: break-word;
		/* overflow-y: hidden; */
		/* overflow-x: hidden; */
	}

	.lr-workspace-page .head {
		position: absolute;
		width: 100%;
		height: 150px;
		top: 0;
		left: 0;
	}

	.lr-workspace-page .banner {
		position: relative;
		width: 100%;
		height: 120px;
		/*background: url(images/banner.png);*/
		background-size: 100% 100%;
	}

	.lr-workspace-page .banner img {
		height: 120px;
	}

	.lr-workspace-page .news {
		position: relative;
		height: 30px;
		background-color: #FFFEEC;
		padding: 0 10px;
	}

	.lr-workspace-page .news:after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 1px;
		content: '';
		-webkit-transform: scaleY(.5);
		transform: scaleY(.5);
		background-color: #f2f2f2;
	}

	.lr-workspace-page .news .left {
		margin-right: 7px;
		font-size: 25px;
		float: left;
		color: #F77338;
		line-height: 23px;
	}

	.lr-workspace-page .news .middle {
		float: left;
		width: 70%;
		display: inline-block;
		font-size: 12px;
		color: #F4520C;
		line-height: 30px;
	}

	.lr-workspace-page .news .right {
		float: right;
		margin-top: 5px;
		padding: 0 6px;
		font-size: 10px;
		color: #F77338;
		border: 1px solid #F66323;
		border-radius: 3px;
	}

	.lr-workspace-page .appbox {
		position: absolute;
		top: 150px;
		left: 0;
		width: 100%;
		min-height: 90px;
		background-color: #fff;
		padding: 10px 5px 0 5px;
		display: -webkit-box;
		display: -webkit-flex;
		display: -ms-flexbox;
		display: flex;
		-webkit-flex-wrap: wrap;
		-ms-flex-wrap: wrap;
		flex-wrap: wrap;
		text-align: center;
		-webkit-box-pack: start;
		-webkit-justify-content: flex-start;
		-ms-flex-pack: start;
		justify-content: flex-start;

		/* self add */
		margin: auto;
	}

	.lr-workspace-page .appitem {
		-webkit-box-flex: 0;
		-webkit-flex: 0 0 33.3%;
		-ms-flex: 0 0 33.3%;
		flex: 0 0 33.3%;
		padding-bottom: 10px;
	}

	.lr-workspace-page .appitem>div {
		margin: auto;
		margin-bottom: 5px;
		height: 45px;
		width: 45px;
		line-height: 45px;
		text-align: center;
		border-radius: 50%;
	}

	.lr-workspace-page .appitem:nth-child(7n+1)>div {
		background-color: #62bbff;
	}

	.lr-workspace-page .appitem:nth-child(7n+2)>div {
		background-color: #7bd2ff;
	}

	.lr-workspace-page .appitem:nth-child(7n+3)>div {
		background-color: #ffd761;
	}

	.lr-workspace-page .appitem:nth-child(7n+4)>div {
		background-color: #fe955c;
	}

	.lr-workspace-page .appitem:nth-child(7n+5)>div {
		background-color: #ff6283;
	}

	.lr-workspace-page .appitem:nth-child(7n+6)>div {
		background-color: #60e3f3;
	}

	.lr-workspace-page .appitem:nth-child(7n)>div {
		background-color: #acc8fe;
	}



	.lr-workspace-page .appitem i {
		color: #ffffff;
		font-size: 25px;
	}

	.lr-workspace-page .appitem>span {
		font-size: 11px;
		color: #333;
	}


	.lr-desktop-msg {
		position: relative;
		width: 100%;
		height: 100%;
	}

	/**/
	.lr-black-panel {
		position: relative;
		width: 100%;
		background-color: #fff;
		margin-bottom: 10px;
	}

	.lr-black-panel .lr-title {
		position: relative;
		width: 100%;
		height: 35px;
		line-height: 35px;
		font-family: PingFangSC-Regular;
		font-size: 14px;
		color: #333333;
		padding-left: 10px;
	}

	.lr-black-panel .lr-title:after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 1px;
		content: '';
		-webkit-transform: scaleY(.5);
		transform: scaleY(.5);
		background-color: #c8c7cc;
	}

	.lr-black-panel .lr-content {
		position: relative;
		width: 100%;
	}

	.lr-black-panel .lr-flex-content {
		display: -webkit-box;
		display: -webkit-flex;
		display: -ms-flexbox;
		display: flex;
		-webkit-flex-wrap: wrap;
		-ms-flex-wrap: wrap;
		flex-wrap: wrap;
		text-align: center;
		-webkit-box-pack: start;
		-webkit-justify-content: flex-start;
		-ms-flex-pack: start;
		justify-content: flex-start;
	}

	.lr-black-panel .lr-flex-content .targetItem {
		-webkit-box-flex: 0;
		-webkit-flex: 0 0 33.33%;
		-ms-flex: 0 0 33.33%;
		flex: 0 0 33.33%;
		height: 80px;
		padding-top: 10px;
		position: relative;
	}

	.lr-black-panel .lr-flex-content .targetItem:before {
		position: absolute;
		right: 0;
		bottom: 0;
		top: 0;
		width: 1px;
		content: '';
		-webkit-transform: scaleX(.5);
		transform: scaleX(.5);
		background-color: #c8c7cc;
	}

	.lr-black-panel .lr-flex-content .targetItem:nth-of-type(3n):before {
		display: none;
	}

	.lr-black-panel .lr-flex-content .targetItem:after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 1px;
		content: '';
		-webkit-transform: scaleY(.5);
		transform: scaleY(.5);
		background-color: #c8c7cc;
	}

	.targetItem .name {
		font-family: PingFangSC-Regular;
		font-size: 12px;
		color: #666666;
		margin-bottom: 5px;
	}

	.targetItem .number {
		font-family: PingFangSC-Regular;
		font-size: 24px;
		color: #0188D2;
	}

	.lr-dtlist-item {
		padding-right: 90px;
	}

	.lr-dtlist-item .date {
		position: absolute;
		right: 10px;
		top: 0;
	}

	.lr-chart-content {
		height: 220px;
	}

	.lr-chart-container {
		position: relative;
		width: 100%;
		height: 100%;
	}
</style>

<template>
	<view>
		<swiper indicator-dots="true">
			<swiper-item v-for="(img,key) in imgUrls" :key="key">
				<image :src="img" />
			</swiper-item>
		</swiper>
		<div class="lr-modulelist-page">
			<div class="lr-app-panel" data-app="abcdefg">
				<div class="title">高效办公</div>
				<div class="content">
					<div id="leaveApp" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<i class="eosfont" style="color:#666666;">&#xe6a3;</i>
							<!-- <view class="fa fa-apple fa-lg"></view> -->
							<!-- <faicon type="quora" color="#000000" size="20"></faicon> -->
							<!-- <i class="eosfont uni-icon">&#xe6a3;</i> -->
						</div>
						<span>请假审批</span>
					</div>
					<div id="costReim" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="eosfont" style="color:#666666;font-size:20px">&#xe611;</view> -->
							<i class="eosfont" style="color:#666666;">&#xe623;</i>
						</div>
						<span>费用报销</span>
					</div>
					<div id="costApp" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:22px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe602;</i>
						</div>
						<span>费用申请</span>
					</div>
					<div id="payApp" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe621;</i>
						</div>
						<span>付费申请</span>
					</div>
					<div id="ReseFundApp" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe630;</i>
						</div>
						<span>备用金申请</span>
					</div>
					<div id="login" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe630;</i>
						</div>
						<span>登录页</span>
					</div>
					<div id="userlist" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe630;</i>
						</div>
						<span>用户管理</span>
					</div>
					<div id="deplist" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe630;</i>
						</div>
						<span>部门管理</span>
					</div>
					<div id="test" class="appitem" data-value="bbbb" @tap="itemClick">
						<div>
							<!-- <view class="uni-icon uni-icon-search" style="color:#666666;font-size:20px"></view> -->
							<i class="eosfont" style="color:#666666;">&#xe630;</i>
						</div>
						<span>全选测试</span>
					</div>
				</div>
			</div>
		</div>
	</view>
</template>

<script>
	import uniIcon from '../../components/uni-icon.vue'
	export default {
		data() {
			return {
				title: '这是段描述性的文字',
				grids: ["../../../static/sp.png", "../../../static/c2.png", "../../../static/c3.png",
					"../../../static/c4.png", "../../../static/c5.png", "../../../static/c6.png",
					"../../../static/c7.png", "../../../static/c8.png", "../../../static/c9.png"
				],
				imgUrls: [
					"../../static/shuijiao.jpg",
					"https://img-cdn-qiniu.dcloud.net.cn/uniapp/images/muwu.jpg",
					"https://img-cdn-qiniu.dcloud.net.cn/uniapp/images/cbd.jpg"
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
							url: "/pages/index/index",
							title: "待处理列表"
						})
						break;
					case "costReim":
						uni.navigateTo({
							url: "/pages/costReim/form/form",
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
						uni.navigateTo({
							url: "/pages/demo/testlogin/testlogin",
							title: "全选测试"
						})
						break;
				}
			}
		}
	}
</script>

<style>
	image,
	swiper,
	.img-view {
		width: 750upx;
		height: 500upx;
	}

	.page-section-title {
		margin-top: 50upx;
	}

	.lr-modulelist-header {
		padding: 6px 6px 6px 40px;
	}

	.lr-modulelist-header .searchBox {
		position: relative;
		width: 100%;
		height: 100%;
		background-color: #0C86D8;
	}

	.lr-modulelist-header .searchBox i {
		position: absolute;
		top: 8px;
		left: 10px;
		color: #fff;
		z-index: 1;
		font-size: 12px;
	}

	.lr-modulelist-header .searchBox .search {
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

	.lr-modulelist-page {}

	.lr-modulelist-page .lr-app-panel {
		position: relative;
		width: 100%;
		height: 100%;
		margin-bottom: 10px;
		background-color: rgba(0, 0, 0, 0);
	}

	.lr-modulelist-page .lr-app-panel .title {
		position: relative;
		width: 100%;
		height: 40px;
		line-height: 40px;
		font-size: 14px;
		color: #333333;
		padding-left: 10px;
		text-align: left;
	}

	.lr-modulelist-page .lr-app-panel .title button {
		position: absolute;
		right: 7px;
		top: 7px;
		height: 26px;
		line-height: 14px;
	}


	.lr-modulelist-page .lr-app-panel .title:after {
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

	.lr-modulelist-page .lr-app-panel>.content {
		position: relative;
		width: 100%;
		min-height: 90px;
		background-color: rgba(0, 0, 0, 0);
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
	}

	.lr-modulelist-page .appitem {
		position: relative;
		-webkit-box-flex: 0;
		-webkit-flex: 0 0 25%;
		-ms-flex: 0 0 25%;
		flex: 0 0 25%;
		padding-bottom: 10px;
	}


	.lr-modulelist-page .appitem>div {
		margin: auto;
		margin-bottom: 5px;
		height: 45px;
		width: 45px;
		line-height: 45px;
		text-align: center;
		border-radius: 50%;
	}


	.lr-modulelist-page .appitem:nth-child(7n+1)>div {
		background-color: #62bbff;
	}

	.lr-modulelist-page .appitem:nth-child(7n+2)>div {
		background-color: #7bd2ff;
	}

	.lr-modulelist-page .appitem:nth-child(7n+3)>div {
		background-color: #ffd761;
	}

	.lr-modulelist-page .appitem:nth-child(7n+4)>div {
		background-color: #fe955c;
	}

	.lr-modulelist-page .appitem:nth-child(7n+5)>div {
		background-color: #ff6283;
	}

	.lr-modulelist-page .appitem:nth-child(7n+6)>div {
		background-color: #60e3f3;
	}

	.lr-modulelist-page .appitem:nth-child(7n)>div {
		background-color: #acc8fe;
	}

	.lr-modulelist-page .appitem i {
		color: #fff;
		font-size: 24px;
	}

	.lr-modulelist-page .appitem>span {
		font-size: 12px;
		color: #333;
	}
</style>

<template>
	<view>
		<custom bgColor="bg-gradual-pink">人员详情</custom>
		<!-- 人员信息 -->
		<view class="uni-padding-wrap uni-common-mt">
			<view class="uni-card" style="border-top-left-radius: 10px;border-top-right-radius: 10px;">
				<view class="uni-card-header uni-card-media" style="border-top: 5px solid #B2B2B2;border-top-left-radius: 10px;border-top-right-radius: 10px;">
					<image style="border-radius: 50%;border:1px #B3B3B3 solid" class="uni-card-media-logo" :src="itemInfo.ProfilePhoto"></image>
					<view class="uni-card-media-body">
						<text class="uni-card-media-text-top">{{itemInfo.UserName}}</text>
						<text class="uni-card-media-text-bottom">{{itemInfo.CompanyName}}/{{itemInfo.OrganizationName}}</text>
					</view>
				</view>
				<view class="uni-card-content">
					<view class="uni-padding-wrap uni-common-mt">
						<view class="title">
							<h4>人员基本信息</h4>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">手机:{{itemInfo.Tel1}}&nbsp;&nbsp;&nbsp;&nbsp;编码:{{itemInfo.UserCode}}</view>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">性别:{{itemInfo.SSex}}&nbsp;&nbsp;&nbsp;&nbsp;民族:汉&nbsp;&nbsp;&nbsp;&nbsp;类型:{{itemInfo.UserType}}</view>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">住址:{{itemInfo.Address}}</view>
						</view>
					</view>
					<view class="uni-padding-wrap uni-common-mt" style="min-height: 200px;">
						<view class="title">
							<h5>人员备注信息</h5>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">{{itemInfo.Remarks}}</view>
						</view>
					</view>
				</view>
			</view>
			<!-- 功能按钮被 -->
			<view class="uni-flex uni-row">
				<view class="text" style="flex: 1;"><button type="warn" style="width: 100%;" @click="delClick">删除</button></view>
				<view class="text" style="flex: 1;"><button type="primary" style="width: 100%;" @click="editClick">编辑</button></view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				itemInfo: {}
			};
		},
		methods:{
			editClick(e){
				uni.navigateTo({
					url:'/pages/users/uform/uform?flag=modify&entity='+JSON.stringify(this.itemInfo)
				})
			},
			delClick(e){
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定要删除该人员信息?',
					success: function(e) {
						if (e.confirm) {
							_this.itemInfo.UIStatus = "Delete";
							_this.$mbservices.Request(_this.$webapi.deleteUser,
								"POST", _this.itemInfo,
								function(ret) {
									uni.showToast({
										title:'删除成功'
									})
								},
								function(ret) {
									uni.showToast({
										title:'删除失败'
									})
								})
						}
					}
				})
			}
		},
		onLoad(option) {
			this.itemInfo = JSON.parse(option.param)
		}
	}
</script>

<style>
	page {
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		background-color: #fff
	}

	view {
		font-size: 28upx;
		line-height: inherit
	}

	.uni-card {
		margin-top: 10upx;
	}
	.text{
		/* margin:15upx 10upx; */
		/* padding: 0 20upx; */
		/* background-color: #ebebeb; */
		width: 80%;
		margin-left: 0upx;
		margin-right: 10upx;
		height: 70upx;
		line-height: 70upx;
		text-align: center;
		color: #777;
		font-size: 26upx;
	}
	button {
		/* margin-top: 30upx;
		margin-bottom: 30upx; */
		/* border: 0px rgba(0,0,0,0); */
		margin-left: 0upx;
		border-color: rgba(0,0,0,0);
		border-radius: 3px;
		-webkit-appearance:none;
	}
	
	.button-sp-area {
		margin: 0 auto;
		width: 60%;
	}
	
	.mini-btn {
		margin-right: 10upx;
	}
</style>

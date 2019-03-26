<template>
	<view>
		<view class="uni-padding-wrap uni-common-mt">
			<view class="uni-card">
				<view class="uni-card-header uni-card-media" style="border-top: 5px solid #B2B2B2;border-top-left-radius: 10px;border-top-right-radius: 10px;">
					<image style="border-radius: 50%;" class="uni-card-media-logo" src="http://img2.imgtn.bdimg.com/it/u=1093392508,3329264726&fm=27&gp=0.jpg"></image>
					<view class="uni-card-media-body">
						<text class="uni-card-media-text-top">张三三</text>
						<text class="uni-card-media-text-bottom">北京竭诚通互联通信有限公司/财务部</text>
					</view>
				</view>
				<view class="uni-card-content">
					<view class="uni-padding-wrap uni-common-mt">
						<view class="uni-form-item uni-column">
							<view class="title">手机:18560163922&nbsp;&nbsp;&nbsp;&nbsp;编码:00011</view>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">性别:女&nbsp;&nbsp;&nbsp;&nbsp;民族:汉&nbsp;&nbsp;&nbsp;&nbsp;职务:总经理</view>
						</view>
						<!-- <view class="uni-form-item uni-column">
							
						</view> -->
						<view class="uni-form-item uni-column">
							<view class="title">住址:山东省济南市历下区民生大街222号民生大厦2231室</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		},
		onLoad(option){
			console.log(option)
		}
	}
</script>

<style>
	.uni-card {
		margin-top: 50upx;
	}

	.page {
		padding-top: 60upx;
		background: #efeff4;
	}

	.image-view {
		height: 480upx;
		overflow: hidden;
	}

	.image {
		width: 100%;
	}
</style>

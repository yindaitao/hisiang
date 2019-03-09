<template>
	<view class="page">
		<view class="uni-steps">
			<view class="step">
				<view class="step-circle">1</view>
				<view class="step-content">
					<view class="step-title">提交申请</view>
				</view>
			</view>
			<view class="step current">
				<view class="step-circle">2</view>
				<view class="step-content">
					<view class="step-title">等待审核</view>
				</view>
			</view>
			<view class="step">
				<view class="step-circle">3</view>
				<view class="step-content">
					<view class="step-title">审核完成</view>
				</view>
			</view>
		</view>
		<view class="uni-padding-wrap uni-common-mt">
			<view class="uni-card">
				<view class="uni-card-header uni-card-media">
					<!-- <image class="uni-card-media-logo" src="https://img-cdn-qiniu.dcloud.net.cn/uniapp/images/uni@2x.png"></image> -->
					<view class="uni-card-media-body">
						<text class="uni-card-media-text-top">{{itemdata.author}}&nbsp;&nbsp;{{itemdata.typetext}}</text>
						<text class="uni-card-media-text-bottom">状态&nbsp;{{itemdata.status}}</text>
					</view>
				</view>
				<view class="uni-card-content image-view">
					<!-- <image src="https://img-cdn-qiniu.dcloud.net.cn/uniapp/images/shuijiao.jpg" class="image"></image> -->
					<view class="image">
						<!-- <text class="uni-card-media-text-bottom">类型&nbsp;{{itemdata.title}}</text>
					<text class="uni-card-media-text-bottom">时间&nbsp;{{itemdata.datetimes}}至{{itemdata.datetimee}}</text><br/>
					<text class="uni-card-media-text-bottom">原因&nbsp;{{itemdata.reason}}</text> -->
						<view class="uni-h3">类型&nbsp;{{itemdata.title}}</view>
						<view class="uni-h5">时间&nbsp;{{itemdata.datetimes}}至{{itemdata.datetimee}}</view>
						<view class="uni-h4">原因&nbsp;{{itemdata.reason}}</view>
					</view>
				</view>
				<view class="uni-card-footer">
					<view class="uni-card-link"></view>
					<view class="uni-card-link"></view>
					<view class="uni-card-link" @tap="formshowhide">处理</view>
				</view>
			</view>
		</view>
		<view class="uni-padding-wrap" v-if="isshowform">
			<form @submit="formSubmit">
				<view>
					<view class="uni-title">批示结果</view>
					<radio-group class="uni-flex" name="gender">
						<label>
							<radio value="同意" />同意</label>
						<label>
							<radio value="不同意" />不同意</label>
					</radio-group>
				</view>
				<view>
					<view class="uni-title">批示备注</view>
					<view class="uni-list">
						<view class="uni-list-cell">
							<view class="uni-textarea">
								<textarea @blur="bindTextAreaBlur" auto-height />
								</view>
						</view>
					</view>
				</view>
				<view class="uni-btn-v uni-common-mt">
					<button class="btn-submit" formType="submit" type="primary">提交</button>
				</view>
			</form>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				itemdata: {},
				isshowform:false
			};
		},
		onLoad(e) {
			if (e.data) {
				this.itemdata = JSON.parse(decodeURIComponent(e.data));
				console.log(JSON.parse(decodeURIComponent(e.data)));
			}
		},
		methods:{
			formshowhide(e){
				if(this.isshowform){
					this.isshowform=false;
				}else{
					this.isshowform=true;
				}
			}
		}
	}
</script>

<style>
	.uni-card {
		margin-top: 5upx;
	}

	.page {
		padding-top: 6upx;
		background: #FFFFFF;
	}

	.image-view {
		min-height: 180upx;
		overflow: hidden;
	}

	.image {
		width: 100%;
		padding: 8px 12px;
	}
</style>

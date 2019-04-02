<template>
	<view>
		<custom bgColor="bg-gradual-pink">请假申请详情</custom>
		<view class="example">
			<uni-steps :data="list2" direction="column" :active="active"></uni-steps>
			<button type="primary" @click="change">改变状态</button>
		</view>
		<!-- <view class="uni-steps">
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
		</view> -->
		<!-- <view class="uni-padding-wrap uni-common-mt">
			<view class="uni-card">
				<view class="uni-card-header uni-card-media">
					<view class="uni-card-media-body">
						<text class="uni-card-media-text-top">{{itemdata.Creator}}&nbsp;&nbsp;{{itemdata.LLeaveType}}</text>
						<text class="uni-card-media-text-bottom">状态&nbsp;{{itemdata.AApproveStatus}}</text>
					</view>
				</view>
				<view class="uni-card-content image-view" style="flex-wrap: wrap;">
					<view class="image">
						<view class="uni-h3">类型&nbsp;{{itemdata.LLeaveType}}</view>
						<view class="uni-h5">时间&nbsp;{{itemdata.BBeginDate}}至{{itemdata.EEndDate}}</view>
						<view class="uni-h4" style="flex-wrap: wrap;margin-right: 10px;">事由&nbsp;{{itemdata.Cause}}</view>
					</view>
				</view>
				<view class="uni-card-footer">
					<view class="uni-card-link">删除</view>
					<view class="uni-card-link">编辑</view>
					<view class="uni-card-link" @tap="formshowhide">处理</view>
				</view>
			</view>
		</view> -->
		<!-- <view class="uni-padding-wrap" v-if="isshowform">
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
		</view> -->
	</view>
</template>

<script>
	import uniSteps from '@/components/uni-steps/uni-steps.vue'
	export default {
		components: {
			uniSteps
		},
		data() {
			return {
				itemdata: {},
				isshowform: false,
				active: 0,
				list1: [{
					title: '事件一'
				}, {
					title: '事件二'
				}, {
					title: '事件三'
				}, {
					title: '事件四'
				}],
				list2: [{
					title: '买家下单',
					desc: '2018-11-11',
					itemdata: this.itemdata
				}, {
					title: '卖家发货',
					desc: '2018-11-12',
					itemdata: this.itemdata
				}, {
					title: '买家签收',
					desc: '2018-11-13',
					itemdata: this.itemdata
				}, {
					title: '交易完成',
					desc: '2018-11-14',
					itemdata: this.itemdata
				}]
			};
		},
		onLoad(e) {
			console.log('ookk');
			if (e.data) {
				this.itemdata = JSON.parse(decodeURIComponent(e.data));
				this.list2 = [];
				this.list2.push({
					title: '提交申请',
					desc: '2018-11-11',
					itemdata: this.itemdata
				});
				this.list2.push({
					title: '经理审核',
					desc: '2018-11-12',
					itemdata: this.itemdata
				});
				this.list2.push({
					title: '总经理审核',
					desc: '2018-11-13',
					itemdata: this.itemdata
				});
				// this.list2.push({title: '交易完成',desc: '2018-11-14',itemdata:this.itemdata});
			}
		},
		methods: {
			formshowhide(e) {
				if (this.isshowform) {
					this.isshowform = false;
				} else {
					this.isshowform = true;
				}
			},
			change() {
				if (this.active < this.list1.length - 1) {
					this.active += 1
				} else {
					this.active = 0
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


	/* 步骤 */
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

	.example {
		padding: 0 30upx 30upx
	}

	.example-title {
		font-size: 32upx;
		line-height: 32upx;
		color: #777;
		margin: 40upx 25upx;
		position: relative
	}

	.example .example-title {
		margin: 40upx 0
	}

	.example-body {
		padding: 0 40upx
	}

	button {
		margin: 30upx;
	}
</style>

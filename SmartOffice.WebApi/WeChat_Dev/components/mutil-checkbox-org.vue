<template>
	<view>
		<!-- 预留间隙 顶吸控制-->
		<view style="position: -webkit-sticky;background-color: #BBBBBB;width: 100%;min-height: 100px;">
			<view style="background-color: #BBBBBB;width: 100%;min-height: 100px">
				<scroll-view scroll-x="true" scroll-left="0" scroll-with-animation="true" :scroll-into-view="curscrollitem">
					<view class="glance-slidenav-tabbar">
						<!-- 组合布局 -->
						<view>
							<view class="uni-flex uni-row">
								<view class="text">返回上级</view>
								<view class="text">进入下级</view>
								<view class="text">关闭窗口</view>
								<view class="text">确定选择</view>
							</view>
							<view class="uni-flex uni-row" style="justify-content: center;flex-wrap: wrap;">
								<a>山东麦哲克有限公司</a>\<a>济南分公司</a>\<a>部门一</a>\<a>分布一</a>\<a>分布一组</a>\<a>分布一组</a>\<a>分布一组</a>\<a>分布一组</a>\<a>分布一组</a>\<a>分布一组</a>
							</view>
						</view>
						<!-- 组合布局 -->
					</view>
				</scroll-view>
			</view>
		</view>

		<!-- 内容 -->
		<view class="ul-swiper-box " style="margin-top: 2upx;">
			<scroll-view class="ul-list" scroll-y @scrolltolower="loadMore()">
				<checkbox-group @change="checkboxChange">
					<view class="content">
						<label class="uni-flex uni-flex-item" :class="item.checked ? 'checkbox selectBox' : 'checkbox '" @click="labelBtn(item.value,index)"
						 v-for="(item,index) in labelList" :key="item.value">
							<checkbox :value="item.value" :checked="item.checked" v-show="false" />{{item.name}}
						</label>
					</view>
				</checkbox-group>
			</scroll-view>
		</view>
		<!-- 内容结束 -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				bardata: [{
					textcontent: '爆款爆款'
				}, {
					textcontent: '包邮'
				}, {
					textcontent: '3折'
				}, {
					textcontent: '2人团'
				}],
				labelName: '',
				labelDataList: '',
				labelList: [{
						name: '可爱可爱可爱可爱可爱可爱可爱可爱可爱1111111',
						value: '0',
						checked: false
					},
					{
						name: '性感性感性感性感性感',
						value: '1',
						checked: false
					},
					{
						name: '温柔温柔',
						value: '2',
						checked: false
					},
					{
						name: '体贴体贴体贴体贴体贴体贴',
						value: '3',
						checked: false
					},
					{
						name: '漂亮漂亮漂亮漂亮漂亮',
						value: '4',
						checked: false
					}, {
						name: '可爱可爱可爱可爱可爱可爱可爱可爱可爱',
						value: '0',
						checked: false
					},
					{
						name: '性感性感性感性感性感',
						value: '1',
						checked: false
					},
					{
						name: '温柔温柔',
						value: '2',
						checked: false
					},
					{
						name: '体贴体贴体贴体贴体贴体贴',
						value: '3',
						checked: false
					},
					{
						name: '漂亮漂亮漂亮漂亮漂亮',
						value: '4',
						checked: false
					}, {
						name: '可爱可爱可爱可爱可爱可爱可爱可爱可爱',
						value: '0',
						checked: false
					},
					{
						name: '性感性感性感性感性感',
						value: '1',
						checked: false
					},
					{
						name: '温柔温柔',
						value: '2',
						checked: false
					},
					{
						name: '体贴体贴体贴体贴体贴体贴',
						value: '3',
						checked: false
					},
					{
						name: '漂亮漂亮漂亮漂亮漂亮',
						value: '4',
						checked: false
					}, {
						name: '可爱可爱可爱可爱可爱可爱可爱可爱可爱',
						value: '0',
						checked: false
					},
					{
						name: '性感性感性感性感性感',
						value: '1',
						checked: false
					},
					{
						name: '温柔温柔',
						value: '2',
						checked: false
					},
					{
						name: '体贴体贴体贴体贴体贴体贴',
						value: '3',
						checked: false
					},
					{
						name: '漂亮漂亮漂亮漂亮漂亮zzzzzzzzzzz',
						value: '4',
						checked: false
					}
				],
			};
		},
		methods: {
			labelBtn(name, index) {
				console.log(name, index, "nameindex")
				this.labelName = name
				if (this.labelDataList.join(',').indexOf(name) > -1) {
					this.labelList[index].checked = true
				} else {
					this.labelList[index].checked = false
				}
			},
			checkboxChange: function(e) {
				this.labelDataList = e.detail.value
				console.log(e)
				console.log('checkbox发生change事件，携带value值为：' + e.detail.value)
				console.log(this.labelDataList, "labelDataList")
			},
		}
	}
</script>

<style>
	/* 吸顶 */
	/* @import './index.css'; */
	.glance-slidenav-tabbar {
		height: 100px;
		display: inline-block;
		display: flex;
		z-index: 999;

		position: fixed;
		top: 0;
		background-color: #BBBBBB;
		width: 100%;
		line-height: 100px;
		min-height: 100px;
	}

	.glance-slidenav-tabbar-item {
		height: 45upx;
		width: 120upx;
		min-height: 45upx;
		width: 100%;
	}

	.glance-slidenav-tabbar-item-text {
		padding: 5upx 0 5upx 0;
		width: 100%;
		line-height: 45upx;
	}

	.glance-slidenav-tabbar .glance-slidenav-tabbar-item-text-magnify {
		-webkit-transform: scale(1.1);
		transform: scale(1.1);
	}

	.glance-slidenav-tabbar .glance-slidenav-tabbar-itme-underline {
		border-radius: 10upx;
		-webkit-border-radius: 10upx;
		-moz-border-radius: 10upx;
	}

	/* 选择项 */
	.selectBox {
		background: #EB5248 !important;
		color: #fff !important;
	}

	.checkbox {
		padding: 5px 10px;
		border: 1px solid #EB5248;
		margin: 10px;
		border-radius: 7upx;
		color: #000;
	}

	.content {
		padding: 10px;
	}

	/* tab bar */
	.ul-uni-tab-bar {
		display: flex;
		flex: 1;
		flex-direction: column;
		overflow: hidden;
		height: 100%;
	}

	.ul-uni-tab-bar .ul-list {
		height: 100%;
	}

	.ul-uni-swiper-tab {
		width: 100%;
		white-space: nowrap;
		line-height: 80upx;
		height: 80upx;
		border-bottom: .1px solid #EAFFEA;
		text-align: -webkit-center;
	}

	.ul-swiper-tab-list {
		font-size: 30upx;
		width: 150upx;
		display: inline-block;
		text-align: center;
		color: #555;
	}

	.ul-swiper-box {
		-webkit-box-flex: 1;
		-webkit-flex: 1;
		-ms-flex: 1;
		flex: 1;
		width: 100%;
		height: calc(100% - 100rpx);

	}

	.infoAll {
		width: 100%;
	}

	.infoAll ul {
		width: 100%;
		overflow: hidden;
	}

	/* 组合布局 */
	.text {
		margin: 15upx 10upx;
		padding: 0 20upx;
		background-color: #ebebeb;
		height: 70upx;
		line-height: 70upx;
		text-align: center;
		color: #777;
		font-size: 26upx;
	}
</style>

<template>
	<view class="ul-uni-tab-bar">
		<custom>支出申请列表</custom>
		<view id="_tabBar" ref="_tabBar" v-if="!isMultiSelect" class="cu-bar search bg-white">
			<view class="search-form round">
				<text class="icon-search"></text>
				<input @focus="InputFocus" @blur="InputBlur" @input="searchInput" :adjust-position="false" type="text" placeholder="输入搜索关键词"
				 confirm-type="search" :value="searchValue">
			</view>
			<view class="action">
				<button class="cu-btn icon" @click="doSearch">
					<text class="icon-search"></text>
				</button>
			</view>
			<view class="action">
				<button class="cu-btn icon" @click="addWorkOrder">
					<text class="icon-roundadd"></text>
				</button>
			</view>
		</view>
		<!-- 列表部分 -->
		<view class="ul-swiper-box" style="margin-top: 2upx;">
			<scroll-view scroll-y @scrolltolower="loadMore()" style="width: 100%;margin-bottom: 10px;" :style="{'height':scrollBarHeight+'px'}">
				<view class="cu-list menu">
					<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in dataList" :key="index"
					 @touchstart="ListTouchStart(index,$event)" @touchmove="ListTouchMove" @touchend="ListTouchEnd" :data-target="'move-box-' + index"
					 @tap="goDetail(list)" style="position: relative;">
						<view class="cu-tag bg-blue" style="position:absolute;top: 10px;right: 10px;" v-if="list.Approve==='No'">草稿</view>
						<view v-if="isMultiSelect" style="height: 100%;text-align:center;vertical-align: middle;margin-top: 30px;">
							<radio @click.stop="radioClick(list)" :checked="list.radchecked"></radio>
						</view>
						<view class="content padding-tb-sm">
							<view>
								<text class="icon-title text-orange"></text>
								{{list.DocNum}}
							</view>
							<view>
								<text class="icon-peoplefill text-blue margin-right-xs"></text>
								{{list.Creator}}/{{list.OrganizationName}}
							</view>
							<view class="text-gray text-sm">
								<text class="icon-timefill margin-right-xs"></text>
								{{list.CreateDate}}
							</view>
							<view class="text-gray text-sm">
								<text class="icon-coin margin-right-xs"></text>
								RMB:{{list.Amount}}
							</view>
						</view>
						<view class="action" v-if="list.Approve!=='No'">
							<view v-if="list.ApproveStatus==='Pending'" class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
							<view v-if="list.ApproveStatus==='Approved'" class="cu-tag round bg-blue light">{{list.AApproveStatus}}</view>
							<view v-if="list.ApproveStatus==='Rejected'" class="cu-tag round bg-red light">{{list.AApproveStatus}}</view>
						</view>
						<view class="move" v-if="list.Approve==='No'">
							<view class="bg-grey" @click.stop="editItem(list)">编辑</view>
							<view class="bg-red" @click.stop="deleteItem(list)">删除</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isMultiSelect: false,
				searchValue: "",
				scrollBarHeight: 0,
				modalName: null,
				dataList: []
			};
		},
		onLoad() {
			//#ifdef MP-WEIXIN
			const query = wx.createSelectorQuery();
			query.select("#_tabBar").boundingClientRect();
			query.selectViewport().scrollOffset();
			var _this = this;
			query.exec(function(res) {
				res[0].top; // #the-id节点的上边界坐标
				res[1].scrollTop; // 显示区域的竖直滚动位置
				_this.scrollBarHeight =
					uni.getSystemInfoSync().screenHeight - _this.CustomBar - res[0].height;
				//uni.getSystemInfoSync().screenHeight -
				//uni.getSystemInfoSync().statusBarHeight -
				//res[0].height -
				//uni.getSystemInfoSync().statusBarHeight;
			});
			//#endif
			//this.dataList = [];
			/*加载数据*/
			this.getReimList();
		},
		methods: {
			getReimList(params) {},
			addWorkOrder() {
				uni.navigateTo({
					url: "/pages/costApp/caform/caform"
				});
			},
		}
	};
</script>

<style>
	.ul-uni-tab-bar {
		display: flex;
		flex: 1;
		flex-direction: column;
		overflow: hidden;
		height: 100%;
	}

	.ul-uni-tab-bar .ul-list {
		width: 750upx;
		height: 100%;
	}

	.ul-uni-swiper-tab {
		width: 100%;
		white-space: nowrap;
		line-height: 80upx;
		height: 80upx;
		border-bottom: 0.1px solid #eaffea;
		text-align: -webkit-center;
	}

	.ul-swiper-tab-list {
		font-size: 30upx;
		width: 150upx;
		display: inline-block;
		text-align: center;
		color: #555;
	}

	.ul-uni-tab-bar .ul-swiper-box {
		-webkit-box-flex: 1;
		-webkit-flex: 1;
		-ms-flex: 1;
		flex: 1;
		width: 100%;
		height: calc(100% - 100rpx);
	}
</style>

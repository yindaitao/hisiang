<template>
	<view class="ul-uni-tab-bar">
		<custom>请假申请列表</custom>
		<view id="_tabBar" ref="_tabBar" v-if="!isMultiSelect" class="cu-bar search bg-white">
			<view class="search-form round">
				<text class="icon-search"></text>
				<input @focus="InputFocus" @blur="InputBlur" :adjust-position="false" type="text" placeholder="输入搜索关键词"
				 confirm-type="search">
			</view>
			<view class="action">
				<button class="cu-btn icon">
					<text class="icon-search"></text>
				</button>
			</view>
			<view class="action">
				<button class="cu-btn icon" @click="addWorkOrder">
					<text class="icon-roundadd"></text>
				</button>
			</view>
		</view>
		<view v-if="isMultiSelect" class="cu-bar search bg-white">
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="allSelectOrNo">{{allSeleStatus?'全选':'全不选'}}</button>
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="selectOther">反选</button>
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="deleteSelect">删除</button>
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="cancelSelModel">取消</button>
			</view>
		</view>
		<!-- <scroll-view v-if="!isMultiSelect"> -->
		<!-- <uni-nav-bar color="#4169E1" background-color="#FFFFFF" fixed="false" rightIcon="uni-icon uni-icon-search"
			 rightIcon1="uni-icon uni-icon-plus" rightText1="添加" @click-left="showCity" @clickRight="doSearch" @clickRight1="addWorkOrder"
			 isleftbtn="false" isrightbtn1="true">
				<view class="input-view">
					<uni-icon type="search" size="22" color="#666666"></uni-icon>
					<input confirm-type="search" :value="searchValue" @input="searchInput" class="input" type="text" placeholder="输入搜索关键词" />
				</view>
			</uni-nav-bar> -->
		<!-- </scroll-view> -->
		<!-- <scroll-view v-if="isMultiSelect" id="tab-bar" class="uni-swiper-tab" scroll-x :scroll-left="scrollLeft" style="text-align: center;width: 100%;">
			<view class="swiper-tab-list active" style="width: 25%;" @click="allSelectOrNo">
				{{allSeleStatus?'全选':'全不选'}}
			</view>
			<view class="swiper-tab-list active" style="width: 25%;" @click="selectOther">
				反选
			</view>
			<view class="swiper-tab-list active" style="width: 25%;" @click="deleteSelect">
				删除
			</view>
			<view class=" swiper-tab-list active" style="width: 25%;" @click="cancelSelModel">
				取消
			</view>
		</scroll-view> -->

		<view class="ul-swiper-box " style="margin-top: 2upx;">

			<scroll-view scroll-y @scrolltolower="loadMore()" style="width: 100%;margin-bottom: 10px;" :style="{'height':scrollBarHeight+'px'}">
				<view class="cu-list menu">
					<view class="cu-item" @longpress="actionView(list)" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in dataList" :key="index" @touchstart="ListTouchStart" @touchmove="ListTouchMove" @touchend="ListTouchEnd" :data-target="'move-box-' + index">
						<view v-if="isMultiSelect" style="height: 100%;text-align:center;vertical-align: middle;margin-top: 30px;">
							<radio @click.stop="radioClick(list)" :checked="list.radchecked"></radio>
						</view>
						<view class="content padding-tb-sm">
							<view>
								<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.Creator}}&nbsp;&nbsp;{{list.LLeaveType}}</view>
							<view class="text-gray text-sm">
								<text class="icon-timefill margin-right-xs"></text> {{list.BBeginDate}}至{{list.EEndDate}}</view>
							<view class="text-gray text-sm">
								<text class="icon-commentfill margin-right-xs"></text> {{list.Cause}}</view>
						</view>
						<view class="action">
							<view class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
						</view>
						<view class="move">
							<view class="bg-grey">编辑</view>
							<view class="bg-red" @click.stop="deleteItem(list)">删除</view>
						</view>
					</view>
				</view>
			</scroll-view>

			<!-- <scroll-view scroll-y @scrolltolower="loadMore()" :style="{'height':scrollBarHeight+'px'}">
				<view class="uni-list">
					<block v-for="(list,index) in dataList" :key="index">
						<view class="uni-list-cell" hover-class="uni-list-cell-hover">
							<view class="uni-triplex-row" @click.stop="itemClick(list)" @longpress="actionView(list)">
								<view v-if="isMultiSelect" style="height: 100%;text-align:center;vertical-align: middle;margin-top: 30px;">
									<radio @click.stop="radioClick(list)" :checked="list.radchecked"></radio>
								</view>
								<view class="uni-triplex-left">
									<text class="uni-title uni-ellipsis">{{list.Creator}}&nbsp;&nbsp;{{list.LLeaveType}}</text>
									<text class="uni-h5">{{list.BBeginDate}}至{{list.EEndDate}}</text>
									<text class="uni-text">{{list.LeaveHoursText}}</text>
									<text class="uni-text-small uni-ellipsis">事由:{{list.Cause}}</text>
								</view>
								<view class="uni-triplex-right">
									<view class="tag-view">
										<uni-tag :text="list.AApproveStatus" type="success" size="small"></uni-tag>
									</view>
								</view>
							</view>
						</view>
					</block>
				</view>
			</scroll-view> -->
		</view>

		<!-- <uni-fab :hasontent="true" :pattern="pattern" :content="content" :horizontal="horizontal" :vertical="vertical"
		 :direction="direction" @trigger="trigger"></uni-fab> -->
	</view>

</template>
<script>
	// import uniNavBar from '@/components/uni-nav-bar.vue';
	// import uniTag from '@/components/uni-tag.vue';
	// import uniIcon from '@/components/uni-icon.vue';
	export default {
		components: {
			// uniNavBar,
			// uniTag,
			// uniIcon
		},
		data() {
			return {
				isMultiSelect: false,
				allSeleStatus: true,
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
				dataList: [],
				pageIndex: 0,
				scrollBarHeight: 0,
				modalName: null,
				listTouchStart: 0,
				listTouchDirection: null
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
		onLoad() {
			//#ifdef MP-WEIXIN
			const query = wx.createSelectorQuery()
			query.select('#_tabBar').boundingClientRect()
			query.selectViewport().scrollOffset()
			var _this = this;
			query.exec(function(res) {
				res[0].top // #the-id节点的上边界坐标
				res[1].scrollTop // 显示区域的竖直滚动位置
				_this.scrollBarHeight = uni.getSystemInfoSync().screenHeight - uni.getSystemInfoSync().statusBarHeight - res[0].height -
					uni.getSystemInfoSync().statusBarHeight;
			})
			//#endif
			this.dataList = [];
			this.getLeaveList();
		},
		methods: {
			editItem(item){},
			deleteItem(item){
				this.modalName=null;
				uni.showModal({
					title:'操作提示',
					content:'确定删除选中项?',
					success(res) {
						if(res.confirm){
							console.log('开始删除');
						}
					}
				})
			},
			getLeaveList(params) {
				uni.showLoading({
					title: '拼命加载中...'
				});
				this.pageIndex = parseInt(this.pageIndex) + 1;
				console.log(uni.getStorageSync('JSUserInfo').UserId);
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: '10',
					type: "Initialize",
					Parameter: {
						LoadChildren: 'NoLoad',
						Conditions: [{
							FieldName: "CreatorId",
							Operation: "EQUAL",
							ConditionValue: parseInt(uni.getStorageSync('JSUserInfo').UserId),
							Relationship: "AND"
						}]
					}
				};
				if (params != undefined && params.length > 0) {
					params.forEach((item) => {
						ajaxJSON.Parameter.Conditions.push(item);
					});
				}
				var _this = this;
				this.$mbservices.Request(this.$webapi.getLeaveList, 'POST', ajaxJSON, function(ret) {
					console.log(ret);
					if (!ret.data.data) {
						_this.dataList = [];
						uni.showToast({
							title: '查无数据'
						});
						return false;
					}
					setTimeout(() => {
						ret.data.data.forEach((item) => {
							item.radchecked = false;
							if (item.ApproveStatus === 'Pending') {
								item.AApproveStatus = "待审核";
							}
							if (item.ApproveStatus === 'Approved') {
								item.AApproveStatus = "已批准";
							}
							if (item.ApproveStatus === 'Rejected') {
								item.AApproveStatus = "已拒绝";
							}
							if (item.LeaveType === 'Annual') {
								item.LLeaveType = "年假"
							}
							if (item.LeaveType === 'Compassionate') {
								item.LLeaveType = "事假"
							}
							if (item.LeaveType === 'Sick') {
								item.LLeaveType = "病假"
							}
							if (item.LeaveType === 'Lieu') {
								item.LLeaveType = "调休"
							}
							if (item.LeaveType === 'Maternity') {
								item.LLeaveType = "产假"
							}
							if (item.LeaveType === 'Paternity') {
								item.LLeaveType = "陪产假"
							}
							if (item.LeaveType === 'Marriage') {
								item.LLeaveType = "婚假"
							}
							if (item.LeaveType === 'Official') {
								item.LLeaveType = "例假"
							}
							if (item.LeaveType === 'Funeral') {
								item.LLeaveType = "丧假"
							}
							if (item.LeaveType === 'Breastfeeding') {
								item.LLeaveType = "哺乳假"
							}
							item.BBeginDate = _this.$mbservices.formatDateTime(new Date(item.BeginDate), 'yyyy-MM-dd hh:mm');
							item.EEndDate = _this.$mbservices.formatDateTime(new Date(item.EndDate), 'yyyy-MM-dd hh:mm')
							_this.dataList.push(item);
						});
						uni.hideLoading();
					}, 1000);
				}, function(ret) {
					uni.showToast({
						title: ret.errMsg,
						icon: 'none',
						success: function() {
							setTimeout(function() {
								uni.navigateBack();
							}, 1000);
						}
					});
				})
			},
			allSelectOrNo(e) {
				this.allSeleStatus = !this.allSeleStatus;
				if (!this.allSeleStatus) {
					this.dataList.forEach((item) => {
						item.radchecked = true;
					})
				} else {
					this.dataList.forEach((item) => {
						item.radchecked = false;
					})
				}
			},
			selectOther(e) {
				this.dataList.forEach((item) => {
					item.radchecked = !item.radchecked;
				})
			},
			deleteSelect(e) {
				console.log('删除进来了');
			},
			cancelSelModel(e) {
				this.isMultiSelect = false;
			},
			radioClick(item) {
				console.log('ok');
				item.radchecked = !item.radchecked;
			},
			actionView(item) {
				this.isMultiSelect = true;
				return true;
				item.radchecked = true;
				uni.showActionSheet({
					itemList: ['编辑', '删除'],
					success: (e) => {
						console.log(e);
					}
				})
			},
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
			},
			// ListTouch触摸开始
			ListTouchStart(e) {
				this.listTouchStart = e.touches[0].pageX
			},
			
			// ListTouch计算方向
			ListTouchMove(e) {
				this.listTouchDirection = e.touches[0].pageX - this.listTouchStart > 0 ? 'right' : 'left'
			},
			
			// ListTouch计算滚动
			ListTouchEnd(e) {
				if (this.listTouchDirection == 'left') {
					this.modalName = e.currentTarget.dataset.target
				} else {
					this.modalName = null
				}
				this.listTouchDirection = null
			}
		}
	}
</script>

<!-- <style>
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
</style> -->

<style>
	@import './wolist.css';

	/* page {
		background-color: #fff;
		width: 100%;
	}

	.infoAll ul li itemcheck {
		margin-left: 1%;
	}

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
		z-index: 10;
	}

	.lr-list-addbtn>i {
		font-size: 24px;
	} */




	/* 左滑开始 */
	/* @charset "UTF-8";

	.uni-swipe-action {
		width: 100%;
		overflow: hidden
	}

	.uni-swipe-action__container {
		background-color: #fff;
		width: 200%;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap
	}

	.uni-swipe-action__container.animtion {
		transition: transform 350ms cubic-bezier(.165, .84, .44, 1)
	}

	.uni-swipe-action__content {
		width: 50%
	}

	.uni-swipe-action__btn-group {
		display: flex;
		flex-direction: row
	}

	.uni-swipe-action--btn {
		padding: 0 32upx;
		color: #fff;
		background-color: #c7c6cd;
		font-size: 28upx;
		display: inline-flex;
		text-align: center;
		flex-direction: row;
		align-items: center
	} */

	/* 左滑结束 */


	/* .cont {
		height: 90upx;
		line-height: 90upx;
		padding: 0 30upx;
		position: relative;
	}

	.cont::before {
		position: absolute;
		z-index: 3;
		left: 0;
		right: 0;
		top: 0;
		height: 1px;
		content: '';
		transform: scaleY(0.5);
		background-color: #c8c7cc;
	}

	.cont::after {
		position: absolute;
		z-index: 3;
		left: 0;
		right: 0;
		bottom: 0;
		height: 1px;
		content: '';
		transform: scaleY(0.5);
		background-color: #c8c7cc;
	} */
</style>
<!-- <style scoped>
	@import './index';
	@import './header';
</style> -->

<template>
	<view>
		<custom>我的审批列表</custom>
		<scroll-view id="_tabBar" ref="_tabBar" scroll-x class="cu-bar bg-white nav text-center">
			<view class="cu-item" :class="index==TabCur?'text-blue cur':''" v-for="(item,index) in tabBars" :key="index" @tap="tapTab(index,$event)"
			 :data-current="index" :data-id="index" :id="'_tabBarItem'+item.id" style="position: relative;">
				<view class="cu-tag badge" style="position:absolute;top: 0px;right: -10px;">
					<block>{{item.num}}</block>
				</view>
				<text>
					{{item.name}}
				</text>
			</view>
		</scroll-view>
		<!-- <view v-if="TabCur===0" class="ul-swiper-box" style="margin-top: 2upx;">
			<scroll-view scroll-y @scrolltolower="loadMore()" style="width: 100%;margin-bottom: 10px;" :style="{'height':scrollBarHeight+'px'}">
				<view class="cu-list menu">
					<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in showList" :key="index"
					 :data-target="'move-box-' + index" @tap="goDetail(list)">
						<view class="content padding-tb-sm">
							<view>
								<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.OriginatorName}}/{{list.BBusinessType}}</view>
							<view class="text-gray text-sm">
								<text class="icon-timefill margin-right-xs"></text> {{list.CreateDate}}</view>
						</view>
						<view class="action">
							<view class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view> -->

		<swiper :current="TabCur" class="swiper-box" duration="300" @change="changeTab" :style="{'height':scrollBarHeight+'px'}">
			<swiper-item v-for="(tab,index1) in newsitems" :key="index1">
				<scroll-view scroll-y @scrolltolower="loadMore()">
					<view class="cu-list menu" :style="{'height':scrollBarHeight+'px'}">
						<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in tab.data" :key="index"
						 :data-target="'move-box-' + index" @tap="goDetail(list)">
							<view class="content padding-tb-sm">
								<view>
									<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.OriginatorName}}/{{list.BBusinessType}}</view>
								<view class="text-gray text-sm">
									<text class="icon-timefill margin-right-xs"></text> {{list.CreateDate}}</view>
							</view>
							<view class="action">
								<view v-if="list.ApproveStatus==='Pending'" class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
								<view v-if="list.ApproveStatus==='Approved'" class="cu-tag round bg-blue light">{{list.AApproveStatus}}</view>
								<view v-if="list.ApproveStatus==='Rejected'" class="cu-tag round bg-red light">{{list.AApproveStatus}}</view>
							</view>
						</view>
					</view>
				</scroll-view>
			</swiper-item>
		</swiper>

		<!-- <view v-if="TabCur===1" class="ul-swiper-box" style="margin-top: 2upx;">
			<scroll-view scroll-y @scrolltolower="loadMore()" style="width: 100%;margin-bottom: 10px;" :style="{'height':scrollBarHeight+'px'}">
				<view class="cu-list menu">
					<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in showList" :key="index"
					 :data-target="'move-box-' + index" @tap="goDetail(list)">
						<view class="content padding-tb-sm">
							<view>
								<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.OriginatorName}}/{{list.BBusinessType}}</view>
							<view class="text-gray text-sm">
								<text class="icon-timefill margin-right-xs"></text> {{list.CreateDate}}</view>
						</view>
						<view class="action">
							<view class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		<view v-if="TabCur===2" class="ul-swiper-box" style="margin-top: 2upx;">
			<scroll-view scroll-y @scrolltolower="loadMore()" style="width: 100%;margin-bottom: 10px;" :style="{'height':scrollBarHeight+'px'}">
				<view class="cu-list menu">
					<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in showList" :key="index"
					 :data-target="'move-box-' + index" @tap="goDetail(list)">
						<view class="content padding-tb-sm">
							<view>
								<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.OriginatorName}}/{{list.BBusinessType}}</view>
							<view class="text-gray text-sm">
								<text class="icon-timefill margin-right-xs"></text> {{list.CreateDate}}</view>
						</view>
						<view class="action">
							<view class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tabBars: [{
						id: 1,
						name: "待审核",
						approvalstatus: "Pending",
						num: 0
					},
					{
						id: 2,
						name: "已审批",
						approvalstatus: "Approved",
						num: 0
					},
					{
						id: 3,
						name: "已拒绝",
						approvalstatus: "Rejected",
						num: 0
					}
				],
				TabCur: 0,
				tabIndex: 0,
				pageIndex: 1,
				showList: [],
				showList4Approved: [],
				showList4Pending: [],
				showList4Rejected: [],
				newsitems: [],
				scrollLeft: 0,
				modalName: null,
				scrollBarHeight: 0,
				isClickChange: false
			}
		},
		methods: {
			goDetail(item) {
				if (item.BusinessType === 'ReimbursementRequest') {
					uni.navigateTo({
						url: "/pages/ApprovalNote/ApprovalNote?data=" + item.DocEntry
					});
				}
				if (item.BusinessType === 'BusinesstravelRequest') {
					uni.navigateTo({
						url: "/pages/ApprovalNote/ApprovalNoteBT?data=" + item.DocEntry
					});
				}
				if (item.BusinessType === 'BorrowRequest') {
					uni.navigateTo({
						url: "/pages/ApprovalNote/ApprovalNoteBorrow?data=" + item.DocEntry
					});
				}
				if (item.BusinessType === 'RepaymentRequest') {
					uni.navigateTo({
						url: "/pages/ApprovalNote/ApprovalNoteRepayment?data=" + item.DocEntry
					});
				}
			},
			loadMore(e) {
				this.newsitems[e].loadingType = 1;
				setTimeout(() => {
					this.addData(e);
				}, 1200);
			},
			addData(e) {
				if (this.newsitems[e].data.length > 30) {
					this.newsitems[e].loadingType = 2;
					return;
				}
				for (let i = 1; i <= 10; i++) {
					this.newsitems[e].data.push(this['data' + Math.floor(Math.random() * 5)]);
				}
				this.newsitems[e].loadingType = 1;
			},
			async changeTab(e) {

				let index = e.detail.current;
				this.TabCur = index;
				this.scrollLeft = (this.TabCur - 1) * 60;
				if (this.TabCur === 0) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "P"
					})
				}
				if (this.TabCur === 1) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "A"
					})
				}
				if (this.TabCur === 2) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "R"
					})
				}
				return false;
				console.log("Index:" + index);
				if (this.isClickChange) {
					this.tabIndex = index;
					this.isClickChange = false;
					return;
				}
				let tabBar = await this.getElSize("_tabBar"),
					tabBarScrollLeft = tabBar.scrollLeft;
				let width = 0;
				console.log("this.tabBars[i].id：");
				console.log(this.getElSize('_tabBarItem' + this.tabBars[index].id));
				for (let i = 0; i < index; i++) {
					let result = await this.getElSize('_tabBarItem' + this.tabBars[i].id);
					width += result.width;
				}
				let winWidth = uni.getSystemInfoSync().windowWidth,
					nowElement = await this.getElSize('_tabBarItem' + this.tabBars[index].id),
					nowWidth = nowElement.width;
				if (width + nowWidth - tabBarScrollLeft > winWidth) {
					this.scrollLeft = width + nowWidth - winWidth;
				}
				if (width < tabBarScrollLeft) {
					this.scrollLeft = width;
				}
				this.isClickChange = false;
				this.tabIndex = index; //一旦访问data就会出问题
			},
			getElSize(id) { //得到元素的size
				return new Promise((res, rej) => {
					uni.createSelectorQuery().select('#' + id).fields({
						size: true,
						scrollOffset: true
					}, (data) => {
						res(data);
					}).exec();
				});
			},
			async tapTab(index, e) { //点击tab-bar
				if (this.tabIndex === index) {
					return false;
				} else {
					let tabBar = await this.getElSize("_tabBar"),
						tabBarScrollLeft = tabBar.scrollLeft; //点击的时候记录并设置scrollLeft
					this.scrollLeft = tabBarScrollLeft;
					this.isClickChange = true;
					this.tabIndex = index;
				}
				this.tabSelect(e);
			},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60;
				if (this.TabCur === 0) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "P"
					})
				}
				if (this.TabCur === 1) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "A"
					})
				}
				if (this.TabCur === 2) {
					this.getApprovalList({
						FieldName: "ApproveStatus",
						Operation: "EQUAL",
						ConditionValue: "R"
					})
				}
			},
			getApprovalList(params) {
				var cons = [{
						FieldName: "Canceled",
						Operation: "EQUAL",
						ConditionValue: "N",
						Relationship: "AND"
					},
					/* {
						FieldName: "Closed",
						Operation: "EQUAL",
						ConditionValue: "N",
						Relationship: "AND"
					},
					{
						FieldName: "DocStatus",
						Operation: "EQUAL",
						ConditionValue: "O",
						Relationship: "AND"
					} */
				];
				if (!this.$mbservices.isEmpty(params)) {
					console.log("进来了-----------------------");
					cons.push(params);
				}
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: "10",
					type: "Initialize",
					Parameter: {
						Sorts: [{
							FieldName: "DocEntry",
							type: "Descending"
						}],
						LoadChildren: "NoLoad",
						Conditions: cons
					}
				};
				this.$mbservices.Request(this.$webapi.getApprovalNotesList, 'POST', ajaxJSON, (res) => {
					console.log(res);
					console.log("看下TabCur:" + this.TabCur);
					if (res.data.RecordCount > 0) {
						this.showList = [];
						this.newsitems[this.TabCur].data = [];
						res.data.data.forEach((item) => {
							if (item.ApproveStatus === 'Pending') {
								item.AApproveStatus = "待审核";
							}
							if (item.ApproveStatus === 'Approved') {
								item.AApproveStatus = "已批准";
							}
							if (item.ApproveStatus === 'Rejected') {
								item.AApproveStatus = "已拒绝";
							}
							if (item.BusinessType === "ReimbursementRequest") {
								item.BBusinessType = "普通报销"
							}
							if (item.BusinessType === "BusinesstravelRequest") {
								item.BBusinessType = "差旅费报销"
							}
							if (item.BusinessType === "BorrowRequest") {
								item.BBusinessType = "借款申请"
							}
							if (item.BusinessType === "RepaymentRequest") {
								item.BBusinessType = "还款申请"
							}
							item.Amount = parseFloat(item.Amount).toString() === 'NaN' ? 0.00 : (item.Amount).toFixed(2);
							//this.showList.push(item);
							this.newsitems[this.TabCur].data.push(item);
						});
						this.tabBars[this.TabCur].num = this.newsitems[this.TabCur].data.length;
						console.log("看下新的集合");
						console.log(this.newsitems);
					}
				}, (err) => {

				})
			},
			randomfn() {
				let ary = [];
				for (let i = 0, length = this.tabBars.length; i < length; i++) {
					let aryItem = {
						loadingType: 0,
						data: []
					};
					/*  */
					ary.push(aryItem);
				}
				console.log(ary);
				return ary;
			}
		},
		onLoad(e) {
			//#ifdef MP-WEIXIN
			const query = wx.createSelectorQuery();
			query.select("#_tabBar").boundingClientRect();
			query.selectViewport().scrollOffset();
			var _this = this;
			query.exec(function(res) {
				res[0].top; // #the-id节点的上边界坐标
				res[1].scrollTop; // 显示区域的竖直滚动位置
				_this.scrollBarHeight = uni.getSystemInfoSync().screenHeight - _this.CustomBar - res[0].height;
			});
			//#endif
			this.newsitems = this.randomfn();
			if (this.TabCur === 0) {
				this.getApprovalList({
					FieldName: "ApproveStatus",
					Operation: "EQUAL",
					ConditionValue: "P"
				});
			}
			if (this.TabCur === 1) {
				this.getApprovalList({
					FieldName: "ApproveStatus",
					Operation: "EQUAL",
					ConditionValue: "A"
				});
			}
			if (this.TabCur === 2) {
				this.getApprovalList({
					FieldName: "ApproveStatus",
					Operation: "EQUAL",
					ConditionValue: "R"
				});
			}
		}
	}
</script>

<style>

</style>

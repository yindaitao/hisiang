<template>
	<view>
		<custom>待办任务列表</custom>
		<scroll-view scroll-x class="bg-white nav fixed" :style="[{top:CustomBar + 'px'}]">
			<view class="cu-bar search bg-white">
				<view class="action" @click="showSinglePicker">
					<text>{{searchTypeArr[searchTypeIndex].label}}</text>
					<text class="icon-triangledownfill"></text>
				</view>
				<view class="search-form round">
					<text class="icon-search"></text>
					<input @focus="InputFocus" @blur="InputBlur" :adjust-position="false" type="text" placeholder="请输入关键字"
					 confirm-type="search" style="float:left;"></input>
				</view>
				<view class="action">
					<!-- <button class="cu-btn bg-green shadow-blur round">搜索</button> -->
					<button class="cu-btn icon" @click="doSearch">
						<text class="icon-search"></text>
					</button>
				</view>
			</view>
		</scroll-view>
		<block>
			<view class="cu-list menu">
				<view class="cu-item" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(list,index) in dataList" :key="index"
				 :data-target="'move-box-' + index" @tap="goDetail(list)">
					<view class="content padding-tb-sm">
						<!-- <view>
							<text class="icon-title text-orange"></text>{{list.DocNum}}</view> -->
						<view>
							<text class="icon-peoplefill text-blue margin-right-xs"></text> {{list.OriginatorName}}/{{list.BBusinessType}}</view>
						<view class="text-gray text-sm">
							<text class="icon-timefill margin-right-xs"></text> {{list.CreateDate}}</view>
						<!-- <view class="text-gray text-sm">
							<text class="icon-coin margin-right-xs"></text>RMB:{{list.Amount}}</view> -->
					</view>
					<view class="action">
						<view class="cu-tag round bg-olive light">{{list.AApproveStatus}}</view>
					</view>
				</view>
			</view>
		</block>
		<mpvue-picker :themeColor="themeColor" ref="mpvuePicker" :mode="mode" :deepLength="deepLength" :pickerValueDefault="pickerValueDefault"
		 @onConfirm="onConfirm" @onCancel="onCancel" :pickerValueArray="searchTypeArr"></mpvue-picker>
	</view>
</template>
<script>
	import mpvuePicker from '@/components/mpvue-picker/mpvuePicker.vue';
	export default {
		components: {
			mpvuePicker
		},
		data() {
			return {
				isFirstLoad: true,
				CustomBar: this.CustomBar,
				TabCur: 0,
				searchTypeIndex: 0,
				searchTypeArr: [{
						label: '请假',
						value: 1
					},
					{
						label: '报销',
						value: 2
					},
					{
						label: '费用',
						value: 3
					},
					{
						label: '付费',
						value: 4
					},
					{
						label: '备用金',
						value: 5
					}
				],
				themeColor: '#007AFF',
				mode: '',
				deepLength: 1,
				pickerValueDefault: [0],
				pageIndex: 0,
				dataList: [],
				modalName: null,
			}
		},
		methods: {
			goDetail(item) {
				switch (item.BusinessType) {
					case "ReimbursementRequest":
						uni.navigateTo({
							url: '/pages/task/taskdetail/taskdetail?data=' + JSON.stringify(item)
						});
						break;
					case "ExpendRequest":
						uni.navigateTo({
							url: '/pages/task/taskdetail/taskcadetail?data=' + JSON.stringify(item)
						});
						break;
					case "BorrowRequest":
						uni.navigateTo({
							url: '/pages/task/taskdetail/taskrfdetail?data=' + JSON.stringify(item)
						});
						break;
					default:
						break;
				}
			},
			onCancel(e) {
				console.log(e)
			},
			onConfirm(e) {
				console.log(e);
				this.searchTypeIndex = e.index;
			},
			showSinglePicker() {
				this.mode = 'selector'
				console.log(this.$refs);
				this.$refs.mpvuePicker.show()
			},
			tabSelect(e) {
				this.TabCur = e.currentTarget.dataset.id;
				this.scrollLeft = (e.currentTarget.dataset.id - 1) * 60
			},
			newShowGetTaskList: async function(params) {
				this.pageIndex = parseInt(this.pageIndex) + 1;
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: '10',
					type: "Initialize",
					Parameter: {
						Sorts: [{
							FieldName: "DocEntry",
							type: "Descending"
						}],
						LoadChildren: 'NoLoad',
						Conditions: [{
								FieldName: "Canceled",
								Operation: "EQUAL",
								ConditionValue: 'N',
								Relationship: "AND"
							},
							{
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
							},
							{
								FieldName: "ApproveStatus",
								Operation: "EQUAL",
								ConditionValue: "P",
								Relationship: "AND"
							},
							{
								FieldName: "CreatorId",
								Operation: "EQUAL",
								ConditionValue: uni.getStorageSync('JSUserInfo').UserId,
								Relationship: "AND"
							}
						]
					}
				};
				if (params != undefined && params.length > 0) {
					params.forEach((item) => {
						ajaxJSON.Parameter.Conditions.push(item);
					});
				}
				var _this = this;
				this.$mbservices.Request(this.$webapi.getTaskList, 'POST', ajaxJSON, function(ret) {
					if (!ret.data.data) {
						_this.dataList = [];
						uni.showToast({
							title: '查无数据'
						});
						return false;
					}
					var _cacheList = [];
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
						if (item.BusinessType === "ReimbursementRequest") {
							item.BBusinessType = "报销申请"
						}
						if (item.BusinessType === "ExpendRequest") {
							item.BBusinessType = "支出申请"
						}
						if (item.BusinessType === "BorrowRequest") {
							item.BBusinessType = "借款申请"
						}

						item.Amount = parseFloat(item.Amount).toFixed(2);
						_cacheList.push(item);
					});
					_this.dataList = _cacheList;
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
				});
			},
			getTaskList(params) {
				uni.showLoading({
					title: '拼命加载中...'
				});
				this.pageIndex = parseInt(this.pageIndex) + 1;
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: '10',
					type: "Initialize",
					Parameter: { //
						Sorts: [{
							FieldName: "DocEntry",
							type: "Descending"
						}],
						LoadChildren: 'NoLoad',
						Conditions: [{
								FieldName: "Canceled",
								Operation: "EQUAL",
								ConditionValue: 'N',
								Relationship: "AND"
							},
							{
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
							},
							{
								FieldName: "ApproveStatus",
								Operation: "EQUAL",
								ConditionValue: "P",
								Relationship: "AND"
							},
							{
								FieldName: "CreatorId",
								Operation: "EQUAL",
								ConditionValue: uni.getStorageSync('JSUserInfo').UserId,
								Relationship: "AND"
							}
						]
					}
				};
				if (params != undefined && params.length > 0) {
					params.forEach((item) => {
						ajaxJSON.Parameter.Conditions.push(item);
					});
				}
				var _this = this;
				this.$mbservices.Request(this.$webapi.getTaskList, 'POST', ajaxJSON, function(ret) {
					if (!ret.data.data) {
						_this.dataList = [];
						uni.showToast({
							title: '查无数据'
						});
						return false;
					}
					_this.dataList = [];
					console.log(ret.data.data);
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
						if (item.BusinessType === "ReimbursementRequest") {
							item.BBusinessType = "报销申请"
						}
						if (item.BusinessType === "ExpendRequest") {
							item.BBusinessType = "支出申请"
						}
						if (item.BusinessType === "BorrowRequest") {
							item.BBusinessType = "借款申请"
						}

						item.Amount = parseFloat(item.Amount).toFixed(2);
						_this.dataList.push(item);
					});
					setTimeout(() => {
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
				});
			}
		},
		onShow() {
			if (!this.isFirstLoad) {
				this.pageIndex = parseInt(this.pageIndex) - 1;
				this.newShowGetTaskList();
			}
			this.isFirstLoad = false;

		},
		onLoad() {
			this.getTaskList();
		}
	}
</script>

<style>
	/* #ifdef MP-ALIPAY */
	.swiper-tab-list {
		display: inline-block;
	}

	/* #endif */
	page {
		padding-top: 45px;
	}
</style>

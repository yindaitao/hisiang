<template>
	<view>
		<custom bgColor="bg-gradual-pink">费用报销明细</custom>
		<view class="cu-bar bg-white solid-bottom margin-top">
			<view class="action">
				<text class="icon-title text-orange"></text> 流程步骤
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow" @tap="deleteItem">删除</button>
			</view>
		</view>
		<view class="bg-white padding">
			<view class="cu-steps">
				<view class="cu-item" :class="index>num?'':'text-blue'" v-for="(item,index) in numList" :key="index">
					<text class="num" :class="index==2?'err':''" :data-index="index + 1"></text> {{item.name}}
				</view>
			</view>
		</view>

		<view class="cu-bar bg-white solid-bottom margin-top">
			<view class="action">
				<text class="icon-title text-orange"></text> 报销明细
			</view>
			<view class="action">
				总金额：<view class="cu-tag round bg-olive light">{{entitys[0].Amount}}</view>
			</view>
		</view>

		<!-- <view class="cu-card dynamic margin-top" :class="isCard?'no-card':''">
			<view class="cu-item shadow">
				<view style="position: relative;">
					<view class="cu-tag bg-blue" style="position:absolute;top: 10px;right: 10px;">费用报销明细(一)</view>
					<view class="content padding-tb-sm">
						<view>
							<text class="icon-list text-blue margin-right-xs"></text>差旅费 报销</view>
						<view class="text-gray text-sm">
							<text class="icon-timefill margin-right-xs"></text> 2019-03-25</view>
						<view class="text-gray text-sm">
							<text class="icon-coin margin-right-xs"></text>备注：这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注</view>
					</view>
				</view>
				<view class="grid flex-sub padding-lr" :class="isCard?'col-3 grid-square':'col-1'">
					<view class="bg-img" :class="isCard?'':'only-img'" style="background-image:url('http://192.168.0.109:8080/Images/timg.jpg');"
					 v-for="(item,index) in isCard?3:1" :key="index">
					</view>
				</view>
				<view class="text-gray text-sm text-right padding">
					<view class="cu-capsule round">
						<view class='cu-tag bg-cyan '>
							明细1总金额
						</view>
						<view class="cu-tag line-cyan">
							200000000
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="cu-card dynamic margin-top" :class="isCard?'no-card':''">
			<view class="cu-item shadow">
				<view style="position: relative;">
					<view class="cu-tag bg-blue" style="position:absolute;top: 10px;right: 10px;">费用报销明细(二)</view>
					<view class="content padding-tb-sm">
						<view>
							<text class="icon-list text-blue margin-right-xs"></text>差旅费 报销</view>
						<view class="text-gray text-sm">
							<text class="icon-timefill margin-right-xs"></text> 2019-03-25</view>
						<view class="text-gray text-sm">
							<text class="icon-coin margin-right-xs"></text>备注：这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注</view>
					</view>
				</view>
				<view class="grid flex-sub padding-lr" :class="isCard?'col-3 grid-square':'col-1'">
					<view class="bg-img" :class="isCard?'':'only-img'" style="background-image:url('http://192.168.0.109:8080/Images/timg.jpg');"
					 v-for="(item,index) in isCard?3:1" :key="index">
					</view>
				</view>
				<view class="text-gray text-sm text-right padding">
					<view class="cu-capsule round">
						<view class='cu-tag bg-cyan '>
							明细2总金额
						</view>
						<view class="cu-tag line-cyan">
							200000000
						</view>
					</view>
				</view>
			</view>
		</view>
		<view class="cu-card dynamic margin-top" :class="isCard?'no-card':''">
			<view class="cu-item shadow">
				<view style="position: relative;">
					<view class="cu-tag bg-blue" style="position:absolute;top: 10px;right: 10px;">费用报销明细(三)</view>
					<view class="content padding-tb-sm">
						<view>
							<text class="icon-list text-blue margin-right-xs"></text>差旅费 报销</view>
						<view class="text-gray text-sm">
							<text class="icon-timefill margin-right-xs"></text> 2019-03-25</view>
						<view class="text-gray text-sm">
							<text class="icon-coin margin-right-xs"></text>备注：这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注这是备注</view>
					</view>
				</view>
				<view class="grid flex-sub padding-lr" :class="isCard?'col-3 grid-square':'col-1'">
					<view class="bg-img" :class="isCard?'':'only-img'" style="background-image:url('http://192.168.0.109:8080/Images/timg.jpg');"
					 v-for="(item,index) in isCard?3:1" :key="index">
					</view>
				</view>
				<view class="text-gray text-sm text-right padding">
					<view class="cu-capsule round">
						<view class='cu-tag bg-cyan '>
							明细3总金额
						</view>
						<view class="cu-tag line-cyan">
							200000000
						</view>
					</view>
				</view>
			</view>
		</view> -->
		<view class="cu-card dynamic margin-top" :class="isCard?'no-card':''" v-for="(item,index1) in entitys[0].ReimbursementLines" :key="index1">
			<view class="cu-item shadow">
				<view style="position: relative;">
					<view class="cu-tag bg-blue" style="position:absolute;top: 10px;right: 10px;">费用报销明细({{NumArray[index1]}})</view>
					<view class="content padding-tb-sm">
						<view>
							<text class="icon-list text-blue margin-right-xs"></text>{{item.ReimbursementTypeName}} 报销</view>
						<view class="text-gray text-sm">
							<text class="icon-timefill margin-right-xs"></text> {{item.DocDate}}</view>
						<view class="text-gray text-sm">
							<text class="icon-coin margin-right-xs"></text>备注：{{item.Remarks}}</view>
					</view>
				</view>
				<view class="grid flex-sub padding-lr" :class="isCard?'col-3 grid-square':'col-1'">
					<view class="bg-img" :class="isCard?'':'only-img'" style="background-image:url('http://192.168.0.109:8080/Images/timg.jpg');"
					 v-for="(item,index) in isCard?3:1" :key="index">
					</view>
				</view>
				<view class="text-gray text-sm text-right padding">
					<view class="cu-capsule round">
						<view class='cu-tag bg-cyan '>
							明细{{index1+1}}总金额
						</view>
						<view class="cu-tag line-cyan">
							{{item.Amount}}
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
				isCard: true,
				scroll: 0,
				NumArray:['一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'],
				numList: [{
					name: '费用报销'
				}, {
					name: '部门经理审核'
				}, {
					name: '经理审核'
				}, {
					name: '总经理审核'
				}],
				num: 1,
				itemData:{},
				pageIndex:0,
				entitys:[]
			};
		},
		methods:{
			deleteItem() {
				var item=this.entitys[0];
				item.UIStatus="Delete";
				item.ReimbursementLines.forEach((_item)=>{
					_item.UIStatus="Delete";
				});
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定删除选中项?',
					success(res) {
						if (res.confirm) {
							console.log(item);
							console.log('开始删除');
							_this.$mbservices.Request(_this.$webapi.submitCostForm, 'POST', item, function(succ) {
								console.log(succ);
								if (succ.statusCode === 200) {
									var cache = [];
								}
							}, function(err) {
								console.log(err);
							})
						}
					}
				})
			},
			getDetailData:function(){
				this.pageIndex = parseInt(this.pageIndex) + 1;
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: '10',
					type: "Initialize",
					Parameter: {
						LoadChildren: 'Load',
						Conditions: [{
							FieldName: "CreatorId",
							Operation: "EQUAL",
							ConditionValue: parseInt(uni.getStorageSync('JSUserInfo').UserId),
							Relationship: "AND"
						},{
							FieldName: "DocEntry",
							Operation: "EQUAL",
							ConditionValue: parseInt(this.itemData.DocEntry),
							Relationship: "AND"
						},{
							FieldName: "DocNum",
							Operation: "EQUAL",
							ConditionValue: this.itemData.DocNum,
							Relationship: "AND"
						}]
					}
				};
				uni.showLoading({
					title: '拼命加载中...'
				});
				var _this=this;
				this.$mbservices.Request(this.$webapi.getReimList, 'POST', ajaxJSON, function(ret) {
					if (!ret.data.data) {
						_this.dataList = [];
						uni.showToast({
							title: '查无数据'
						});
						return false;
					}
					setTimeout(() => {
						ret.data.data.forEach((item) => {
							if (item.ApproveStatus === 'Pending') {
								item.AApproveStatus = "待审核";
							}
							if (item.ApproveStatus === 'Approved') {
								item.AApproveStatus = "已批准";
							}
							if (item.ApproveStatus === 'Rejected') {
								item.AApproveStatus = "已拒绝";
							}
							item.Amount = parseFloat(item.Amount).toFixed(2);
							_this.entitys.push(item);
						});
						console.log('看详细数据');
						console.log(_this.entitys);
						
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
				
			}
		},
		onLoad(e) {
			console.log(e);
			this.itemData=JSON.parse(e.data);
			this.getDetailData();
		}
	}
</script>

<style>

</style>

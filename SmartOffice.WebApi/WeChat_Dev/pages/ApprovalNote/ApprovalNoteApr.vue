<template>
	<view>
		<custom>审批:{{requestType}}</custom>
		<view class="bg-white padding" v-if="itemApprovalNote.ApproveStatus==='Pending'&&thisUserId===itemApprovalNote.CreatorId+''">
			<view class="cu-form-group">
				<textarea data-placeholder="在此输入审批意见" maxlength="-1" :disabled="modalName!=null" placeholder-class='placeholder'
				 :class="textareaAValue?'value':''" @input="textareaAInput"></textarea>
			</view>
		</view>
		<view class="cu-bar bg-white solid-bottom solid-top" v-if="itemApprovalNote.ApproveStatus==='Pending'&&thisUserId===itemApprovalNote.CreatorId+''">
			<view class="action">
				<text class="icon-title text-orange"></text> 审批操作
			</view>
			<view class="action">
				<button class='cu-btn bg-red shadow' @click="actionClick('R',$event)">拒绝</button>
				<button class='cu-btn bg-green shadow margin-left-sm' @click="actionClick('A',$event)">通过</button>
			</view>
		</view>

		<view>
			<!-- <view class="cu-tag round bg-olive light">电影</view>
			<view class="cu-tag round bg-blue light">旅行</view> -->
			<view class="cu-bar bg-white solid-bottom solid-top">
				<view class="action">
					<text class="icon-title text-orange"></text> 单据信息<text class="cu-tag round bg-orange text-white shadow" v-if="itemOption.ApprovalCount>1">财务作废{{itemOption.ApprovalCount}}次审批</text>
				</view>
				<view class="action">
					<button class='cu-btn bg-gray icon' @click="showhide(1,$event)"><text :class="[isShow1?'icon-fold':'icon-unfold']"></text></button>
				</view>
			</view>
			<view class="cu-list menu sm-border" v-if="isShow1">
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">申请人/单号</text>
					</view>
					<view class="action">
						<view class="cu-tag round bg-olive light">{{itemOption.Creator}}</view>
						<view class="cu-tag round bg-orange light">{{itemOption.DocEntry}}</view>
						<!-- <view class="cu-tag round bg-blue light">冲销借款:{{itemOption.IsRepaymentBorrow==='Yes'?'是':'否'}}</view> -->
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">所属公司</text>
					</view>
					<view class="action">
						{{itemOption.InvCompanyName}}
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">所属部门</text>
					</view>
					<view class="action">
						{{itemOption.InvOrganizationName}}
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">费用类型</text>
					</view>
					<view class="action">
						{{itemOption.CostTypeName}}
						<!-- <view class="cu-tag round bg-blue light" v-if="itemOption.CostTypeCode==='QCFY'">{{itemOption.VehicleManagementName}}</view> -->
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">收款公司</text>
					</view>
					<view class="action">
						{{itemOption.PayToCompanyName}}
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">预支说明</text>
					</view>
					<view class="action">
						{{itemOption.Instructions}}
					</view>
				</view>
				<!-- <view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">天数/补贴</text>
					</view>
					<view class="action">
						<text class="text-bold">{{itemOption.Days}}(天)</text>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<text class="text-blue">{{itemOption.AllowanceAmount}}</text>
					</view>
				</view> -->
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">花费金额</text>
					</view>
					<view class="action">
						{{itemOption.Amount}}
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">发票类型</text>
					</view>
					<view class="action">
						{{itemOption.CostTypeName}}
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">使用范围</text>
					</view>
					<view class="action">
						<view v-if="itemOption.AdvanceUseLimitType==='Common'">
							<checkbox class="checked" checked="true" value="A" disabled></checkbox><text class="margin-left-sm">公用</text>
						</view>
						<view v-if="itemOption.AdvanceUseLimitType==='SomeOrganization'">
							<checkbox class="checked" checked="true" value="A" disabled></checkbox><text class="margin-left-sm">指定部门</text>
						</view>
						<view v-if="itemOption.AdvanceUseLimitType==='SomePeople'">
							<checkbox class="checked" checked="true" value="A" disabled></checkbox><text class="margin-left-sm">指定人员</text>
						</view>
						<!-- {{itemOption.ReceiveAmount}} -->
					</view>
				</view>
				<view class="cu-item">
					<view class="content">
						<text class="cuIcon-tagfill text-red  margin-right-xs"></text>
						<text class="text-grey">备注</text>
					</view>
					<view class="action">
						{{itemOption.Remarks}}
					</view>
				</view>
			</view>

			<!-- 单据明细 -->
			<view class="cu-bar bg-white solid-bottom solid-top">
				<view class="action">
					<text class="icon-title text-orange"></text> 单据明细
				</view>
				<view class="action">
					<button class='cu-btn bg-gray icon' @click="showhide(2,$event)"><text :class="[isShow2?'icon-fold':'icon-unfold']"></text></button>
				</view>
			</view>

			<view class="cu-list menu sm-border margin-left-sm" v-if="isShow2&&itemOption.BusinesstravelRequestLines1.length>0">
				<text class="bg-gradual-purple radius text-center shadow-blur padding-lr margin-top-xs text-ABC">按金额消耗合计(CNY):{{itemOption.lines1Sum}}</text>
				<view class="cu-item" v-for="(item,index) in itemOption.BusinesstravelRequestLines1" :value="index" :key="index">
					<view class="cu-tag round bg-olive light">{{(index+1)}}</view>
					<view class="content">
						<text>项目名称:{{item.ItemName}}</text><text class="text-blue margin-left-sm">状态:【{{item.LineStatus==='Open'?'未清':'已清'}}】</text><br />
						<text>单价*数量:{{item.UnitPrice}}*{{item.Count}}</text><br />
						<text>花费金额(CNY):</text><text class="text-blue">{{item.Amount}}</text><br />
						<text>可消耗金额(CNY):<text class="text-blue">{{item.TotalAmount}}</text></text><br />
						<text>剩余可消耗金额(CNY):<text class="text-blue">{{item.OpenTotalAmount}}</text></text><br />
						<!-- <text>查看使用记录:</text><button class='cu-btn bg-green sm' @tap="openReceipt(item.Imgs)">查看</button> -->
					</view>
				</view>
			</view>

			<view class="cu-list menu sm-border margin-left-sm" v-if="isShow2&&itemOption.BusinesstravelRequestLines2.length>0">
				<text class="bg-gradual-red radius text-center shadow-blur padding-lr text-ABC">按数量消耗合计(CNY):{{itemOption.lines2Sum}}</text>
				<view class="cu-item" v-for="(item,index) in itemOption.BusinesstravelRequestLines2" :value="index" :key="index">
					<view class="cu-tag round bg-olive light">{{(index+1)}}</view>
					<view class="content">
						<text>项目名称:{{item.ItemName}}</text><text class="text-blue margin-left-sm">状态:【{{item.LineStatus==='Open'?'未清':'已清'}}】</text><br />
						<text>单价*数量:{{item.UnitPrice}}*{{item.Count}}</text><br />
						<text>花费金额(CNY):</text><text class="text-blue">{{item.Amount}}</text><br />
						<text>可消耗数量(CNY):<text class="text-blue">{{item.TotalCount}}</text></text><br />
						<text>剩余可消耗数量(CNY):<text class="text-blue">{{item.OpenTotalCount}}</text></text><br />
						<!-- <text>查看使用记录:</text><button class='cu-btn bg-green sm' @tap="openReceipt(item.Imgs)">查看</button> -->
					</view>
				</view>
			</view>
			<!-- 分摊明细 -->
			<view class="cu-bar bg-white solid-bottom solid-top" v-if="isShow3View">
				<view class="action">
					<text class="icon-title text-orange"></text> 指定消耗范围
				</view>
				<view class="action">
					<button class='cu-btn bg-gray icon' @click="showhide(3,$event)"><text :class="[isShow3?'icon-fold':'icon-unfold']"></text></button>
				</view>
			</view>
			<view class="cu-list menu sm-border margin-left-sm" v-if="isShow3&&isShow3View">
				<view class="cu-item" v-for="(item,index) in itemOption.AdvancePayRequestOriginators" :value="index" :key="index">
					<view class="cu-tag round bg-olive light">{{(index+1)}}</view>
					<view class="content">
						<text>所属公司:{{item.CompanyName}}</text><br />
						<text>指定部门:{{item.OrganizationName}}</text><br />
						<view v-if="item.UserName!==null&&item.UserName!==''">指定人员:{{item.UserName}}</view><br />
					</view>

				</view>
			</view>
			<view class="cu-list menu sm-border margin-left-sm" v-if="isShow4&&isShow4View">
				<view class="cu-item" v-for="(item,index) in itemOption.BusinesstravelRequestRepaymentLines" :value="index" :key="index">
					<view class="cu-tag round bg-olive light">{{(index+1)}}</view>
					<view class="content">
						<text>借款单号:</text><text class="text-bold bg-gray radius padding-lr-xl">{{item.BorrowRequestDocEntry}}</text><br />
						<text>本次冲销:</text><text class="text-blue">{{item.Amount}}(元)</text><br>
					</view>
					<view class="action"><button class='cu-btn bg-green shadow' @tap="showBorrowRequest(item.BorrowRequestDocEntry)">查看借款</button></view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				itemData: 0,
				itemApprovalNote: {},
				itemOption: {},
				requestType: '',
				isCard: false,
				modalName: null,
				textareaAValue: "",
				isShow1: true,
				isShow2: false,
				isShow3: false,
				isShow4: false,
				isShow1View: true,
				isShow2View: true,
				isShow3View: false,
				isShow4View: false,
				thisUserId: ""
			}
		},
		methods: {
			showBorrowRequest(DocEntry) {
				if (this.$mbservices.isEmpty(DocEntry)) {
					return false;
				}
				uni.navigateTo({
					url: '/pages/ApprovalNote/ApprovalNoteBorrow?data=' + DocEntry + '&flag=app'
				})
			},
			openReceipt(url) {
				if (this.$mbservices.isEmpty(url)) {
					return false;
				}
				uni.navigateTo({
					url: '/pages/ApprovalNote/ReceiptPage/ReceiptPage?data=' + JSON.stringify({
						url: this.$webapi.webroot + '/' + url
					})
				})
			},
			showhide(type, e) {
				switch (type) {
					case 1:
						this.isShow1 = !this.isShow1;
						break;
					case 2:
						this.isShow2 = !this.isShow2;
						break;
					case 3:
						this.isShow3 = !this.isShow3;
						break;
					case 4:
						this.isShow4 = !this.isShow4;
						break;
					default:
						break;
				}
			},
			textareaAInput(e) {
				this.textareaAValue = e.detail.value
			},
			actionClick(type, e) {
				var _content = type === 'A' ? '确定同意申请?' : "确定拒绝申请?";
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: _content,
					success: function(succ) {
						if (succ.confirm) {
							uni.showLoading({
								title: '正在提交审批...'
							})
							/* 开始提交审批 */
							_this.itemApprovalNote.UIStatus = "Modify";
							_this.itemApprovalNote.ApproveStatus = type;
							_this.itemApprovalNote.ApprovalComments = _this.textareaAValue;
							_this.itemApprovalNote.Approver = parseInt(uni.getStorageSync('JSUserInfo').UserId);
							var _$this = _this;
							_this.$mbservices.Request(_this.$webapi.submitApproveNote, 'POST', _this.itemApprovalNote, function(retsucc) {
								if (retsucc.data.RecordCount == undefined || retsucc.data.RecordCount <= 0) {
									uni.showToast({
										title: '' + retsucc.data
									})
									return false;
								}
								_this.$mbservices.setIsRefresh(true);
								uni.showToast({
									title: '审批成功'
								});
								uni.hideLoading();
							}, function(reterr) {
								uni.showToast({
									title: '审批失败:' + reterr.data
								});
								uni.hideLoading();
							})
							/* 结束提交审批 */
						}
					},
				});
			}
		},
		onLoad(e) {
			try {
				/* uni.showModal({
					title: '看传值',
					content: e.data
				}) */
				this.itemData = JSON.parse(e.data);
				//获取
			} catch (e) {
				//TODO handle the exception
				uni.showToast({
					title: '获取DocEntry失败',
					icon: 'none'
				})
			}
			this.thisUserId = uni.getStorageSync('JSUserInfo').UserId;
			//获取ApprovalNote
			var criteria = {
				type: "Search",
				Parameter: {
					Conditions: [{
						FieldName: "DocEntry",
						Operation: "EQUAL",
						ConditionValue: this.itemData
					}]
				}
			};
			var _this = this;
			this.$mbservices.Request(this.$webapi.getTaskList, "POST", criteria, function(res) {
				if (parseInt(res.data.RecordCount) >= 1) {
					_this.itemApprovalNote = res.data.data[0];
					var requestUrl = "";
					switch (res.data.data[0].BusinessType) {
						case "ReimbursementRequest":
							requestUrl = _this.$webapi.getReimList;
							_this.requestType = "普通报销申请";
							break;
						case "BorrowRequest":
							requestUrl = _this.$webapi.getItemBorrowRequest;
							_this.requestType = "借款申请";
							break;
						case "BusinesstravelRequest":
							requestUrl = _this.$webapi.getBusinesstravelRequestItemDetail;
							_this.requestType = "差旅费报销申请";
							break;
						case "RepaymentRequest":
							requestUrl = _this.$webapi.getRepaymentRequestItemDetail;
							_this.requestType = "还款申请";
							break;
						case "AdvancePayRequest":
							requestUrl = _this.$webapi.getAdvancePayRequestItemDetail;
							_this.requestType = "预支报销申请";
							break;
						default:
							break;
					}

					if (_this.$mbservices.isEmpty(requestUrl)) {
						uni.showToast({
							title: '请求地址有问题',
							icon: 'none'
						});
						return false;
					}
					var _criteria = {
						type: "Search",
						Parameter: {
							Conditions: [{
								FieldName: "DocEntry",
								Operation: "EQUAL",
								ConditionValue: res.data.data[0].BusinessOrderNo
							}]
						}
					};
					//请求数据
					_this.$mbservices.Request(requestUrl, 'POST', _criteria, item => {
						if (item.data.RecordCount >= 1) {
							_this.itemOption = item.data.data[0];
							if (_this.requestType === "预支报销申请") {
								if (_this.itemOption.AdvancePayRequestLines.length > 0) {
									_this.itemOption.BusinesstravelRequestLines1 = [];
									_this.itemOption.BusinesstravelRequestLines2 = [];
									_this.itemOption.lines1Sum = 0;
									_this.itemOption.lines2Sum = 0;
									_this.itemOption.AdvancePayRequestLines.forEach((_item_) => {
										if (_item_.DetailType === 'ByAmount') {
											_this.itemOption.lines1Sum += parseFloat(_item_.Amount);
											_item_.Amount = parseFloat(_item_.Amount).toFixed(2);
											_this.itemOption.BusinesstravelRequestLines1.push(_item_);
										}
										if (_item_.DetailType === 'ByCount') {
											_this.itemOption.lines2Sum += parseFloat(_item_.Amount);
											_item_.Amount = parseFloat(_item_.Amount).toFixed(2);
											_this.itemOption.BusinesstravelRequestLines2.push(_item_);
										}
										_item_.isHavePic = false;
										if (!_this.$mbservices.isEmpty(_item_.Imgs)) {
											_item_.isHavePic = true;
										}
									});
									_this.itemOption.lines1Sum = parseFloat(_this.itemOption.lines1Sum).toString() === 'NaN' ? '0.00' :
										parseFloat(_this.itemOption.lines1Sum).toFixed(2);
									_this.itemOption.lines2Sum = parseFloat(_this.itemOption.lines2Sum).toString() === 'NaN' ? '0.00' :
										parseFloat(_this.itemOption.lines2Sum).toFixed(2);
									_this.itemOption.Amount = parseFloat(_this.itemOption.Amount).toString() === 'NaN' ? '0.00' : parseFloat(
										_this.itemOption.Amount).toFixed(2);
								}

							}
							if (_this.itemOption.AdvanceUseLimitType !== 'Common' && _this.itemOption.AdvancePayRequestOriginators.length >
								0) {
								_this.isShow3View = true;
							}
						}
					}, errItem => {

					})
				} else {
					uni.showToast({
						title: '获取记录失败ApproveNote',
						icon: 'none'
					})
				}
			}, function(err) {

			})
		}
	}
</script>

<style>

</style>

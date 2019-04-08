<template>
	<view class="ul-uni-tab-bar">
		<custom>人员列表</custom>
		<view v-if="!checkModel" class="cu-bar search bg-white">
			<view class="search-form round">
				<text class="icon-search"></text>
				<input @focus="InputFocus" @blur="InputBlur" @input="searchInput" :adjust-position="false" type="text" placeholder="输入搜索关键词"
				 confirm-type="search"/>
			</view>
			<view class="action">
				<button class="cu-btn icon" @click="doSearch">
					<text class="icon-search"></text>
				</button>
			</view>
			<view class="action">
				<button class="cu-btn icon" @click="addForm">
					<text class="icon-roundadd"></text>
				</button>
			</view>
		</view>
		<view v-if="checkModel" class="cu-bar search bg-white">
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="deleteArray">删除</button>
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="calcelCheck">取消</button>
			</view>
			<view class="action">
				<!-- <button class="cu-btn bg-green shadow-blur round" @click="selectOther">反选</button> -->
			</view>
			<view class="action">
				<button class="cu-btn bg-green shadow-blur round" @click="tapAllCheck">{{!allcheck?'全选':'全不选'}}</button>
			</view>
		</view>
		<!-- <scroll-view v-if="!checkModel">
			<uni-nav-bar color="#4169E1" background-color="#FFFFFF" fixed="false" rightIcon="uni-icon uni-icon-search"
			 rightIcon1="uni-icon uni-icon-plus" rightText1="添加" @click-left="showCity" @clickRight="doSearch" @clickRight1="addForm"
			 isleftbtn="false" isrightbtn1="true">
				<view class="input-view">
					<uni-icon type="search" size="22" color="#666666"></uni-icon>
					<input confirm-type="search" :value="searchValue" @input="searchInput" class="input" type="text" placeholder="输入搜索关键词" />
				</view>
			</uni-nav-bar>
		</scroll-view> -->
		<!-- <scroll-view v-if="checkModel" class="eosfont uni-sousou">
			<uni-nav-bar color="#333333" background-color="#FFFFFF" fixed="false" rightText="取消" @clickRight="doSearch"
			 @click-right="calcelCheck" isrightbtn1="true" rightText1="删除" @clickRight1="deleteArray">
				<block slot="left">
					<view class="city" @click="tapAllCheck" style="margin-left: 0upx;">
						<text v-if="allcheck" style="margin-left: 0upx;">全不选</text>
						<text v-else="" style="margin-left: 0upx;">全&nbsp;&nbsp;&nbsp;选</text>
					</view>
				</block>
				<view class="input-view" v-if="false">
					<uni-icon type="search" size="22" color="#666666"></uni-icon>
					<input confirm-type="search" @confirm="confirm" class="input" type="text" placeholder="输入搜索关键词" />
				</view>
			</uni-nav-bar>
		</scroll-view> -->
		<!-- 内容 -->
		<view class="ul-swiper-box " style="margin-bottom: 10upx;">
			<scroll-view class="ul-list" scroll-y @scrolltolower="loadMore()">

				<view class="cu-list menu menu-avatar">
					<view class="cu-item" @longpress="longpress" @tap="itemClick(item)" :class="modalName=='move-box-'+ index?'move-cur':''" v-for="(item,index) in userList" :key="index"
					 @touchstart="ListTouchStart" @touchmove="ListTouchMove" @touchend="ListTouchEnd" :data-target="'move-box-' + index">
						
						<view class="cu-avatar round lg" :style="[{backgroundImage:'url('+item.ProfilePhoto+')'}]"></view>
						<view class="content">
							<view class="text-grey">姓名:{{item.UUserName}}</view>
							<view class="text-gray text-sm">
								<!-- <text class="icon-infofill text-red  margin-right-xs"></text> -->
								{{item.CCompanyName}}/{{item.OOrganizationName}}
							</view>
						</view>
						<view class="action">
							<view class="text-grey text-xs">{{item.Tel1}}</view>
							<view class="cu-tag round bg-grey sm">{{item.RoleType}}</view>
						</view>
						<view class="action">
							<checkbox v-if="item.isshowselect" :value="item.UserCode" :checked="item.ischecked" @click.stop="CheckBoxClick(item)" />
						</view>
						<view class="move">
							<view class="bg-grey" @click.stop="top(index,$event)">编辑</view>
							<view class="bg-red" @click.stop="delect(index,$event)">删除</view>
						</view>
					</view>
				</view>


				<!-- <div class="infoAll">
					<ul>
						<li @longpress="longpress" @touchstart="touchStart($event)" @touchend="touchEnd($event,index)" :data-type="item.type"
						 @tap="itemClick(item)" v-for="(item,index) in userList" :key="index">
							<view class="item-checkbox" style="padding: 0 12upx;">
								<checkbox v-if="item.isshowselect" :value="item.UserCode" :checked="item.ischecked" @click.stop="CheckBoxClick(item)" />
							</view>
							<div class="imgInfo" @click="recover(index)">
								<img :src="item.ProfilePhoto">
							</div>
							<div class="centerInfo">
								<view class="uni-flex uni-row">
									<view style="font-size: 30rpx;">姓名:{{item.UUserName}}</view>
								</view>
								<view class="uni-flex uni-row">
									<view style="font-size: 24rpx;color: #7C8489;">电话:{{item.Tel1}}</view>
								</view>
								<view class="uni-flex uni-row">
									<view style="font-size: 24rpx;color: #7C8489;">{{item.CCompanyName}}/{{item.OOrganizationName}}</view>
								</view>
							</div>
							<div class="timeInfo">
								<view class="tag-view infoNum">
									<uni-tag style="min-width: 160upx;" :text="item.RoleType" :type="item.SuperUser=='No'?'primary':'error'" size="small"></uni-tag>
								</view>
							</div>
							<div class="top" @click.stop="top(index,$event)">
								编辑
							</div>
							<div class="delect" @click.stop="delect(index,$event)">
								删除
							</div>
						</li>
					</ul>
				</div> -->
			</scroll-view>
		</view>
		<!-- 内容结束 -->
	</view>
</template>

<script>
	import uniNavBar from '../../../components/uni-nav-bar.vue';
	import uniIcon from '../../../components/uni-icon.vue';
	import uniFab from '@/components/uni-fab/uni-fab.vue';
	import uniTag from '@/components/uni-tag/uni-tag.vue';
	export default {
		data() {
			return {
				hascontent: "",
				pickerValueArray: "",
				themeColor: "",
				hascontpanel: false,
				allcheck: false,
				checkModel: false,
				headerPosition: "fixed",
				userInfo: {},
				contentStyleObj: {
					height: ''
				},
				searchValue: "",
				searchParams: [],
				pageIndex: 0,
				userList: [],
				modalName: null,
				listTouchStart: 0,
				listTouchDirection: null,
			}
		},
		components: {
			uniIcon,
			uniNavBar,
			uniFab,
			uniTag
		},
		onReachBottom() {
			console.log("onReachBottom");
			this.searchParams = [];
			this.searchValue = "";
			this.checkModel = false;
			this.userList.forEach((item) => {
				item.isshowselect = false;
			});
			this.pageIndex = 0;
			this.userList = [];
			this.getUserList();
			setTimeout(() => {
				uni.stopPullDownRefresh();
			}, 1000)
		},
		onPullDownRefresh() {
			this.searchParams = [];
			this.searchValue = "";
			this.checkModel = false;
			this.userList.forEach((item) => {
				item.isshowselect = false;
			});
			this.pageIndex = 0;
			this.userList = [];
			this.getUserList();
			setTimeout(() => {
				uni.stopPullDownRefresh();
			}, 1000)
		},
		onLoad: function(e) {
			this.getUserList();
		},
		methods: {
			CheckBoxClick(item) {
				item.ischecked = !item.ischecked;
			},
			searchInput(e) {
				this.searchValue = e.detail.value;
			},
			getUserList(params) {
				uni.showLoading({
					title: '拼命加载中...'
				});
				this.pageIndex = parseInt(this.pageIndex) + 1;
				var ajaxJSON = {
					pageIndex: this.pageIndex,
					rowsPerPage: '10',
					type: "Initialize",
					Parameter: {
						LoadChildren: 'NoLoad',
						Conditions: [{
							FieldName: "UserId",
							Operation: "GRATER_THAN",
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
				this.$mbservices.Request(this.$webapi.getUserList, 'POST', ajaxJSON, function(ret) {
					if (!ret.data.data) {
						_this.userList = [];
						uni.showToast({
							title: '查无数据'
						});
						return false;
					}
					setTimeout(() => {
						ret.data.data.forEach((item) => {
							if (item.ProfilePhoto == '' || item.ProfilePhoto == undefined || item.ProfilePhoto == null || item.ProfilePhoto ==
								'null' || item.ProfilePhoto == 'NULL') {
								if (item.Sex === 'Man') {
									item.ProfilePhoto = '../../../static/man.png';
									item.SSex = '男'
								}
								if (item.Sex === 'Woman') {
									item.ProfilePhoto = '../../../static/felame.png';
									item.SSex = '女'
								}
							}
							item.ischecked = false;
							item.type = 0;
							item.isshowselect = false;
							if (item.CompanyName != null && item.CompanyName != undefined && item.CompanyName != "") {
								item.CCompanyName = (item.CompanyName.length > 5) ? item.CompanyName.substr(0, 5) : item.CompanyName;
							}
							if (item.OrganizationName != null && item.OrganizationName != undefined && item.OrganizationName != "") {
								item.OOrganizationName = (item.OrganizationName.length > 5) ? item.OrganizationName.substr(0, 5) : item.OrganizationName;
							}
							if (item.UserName != null && item.UserName != undefined && item.UserName != "") {
								item.UUserName = (item.UserName.length > 5) ? item.UserName.substr(0, 5) : item.UserName;
							}
							item.UserType = (item.SuperUser == 'No') ? '普通' : '管理员';
							_this.userList.push(item);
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
			loadMore() {
				if (this.checkModel) {
					return false;
				}
				if (this.searchValue != undefined && this.searchValue.length > 0) {
					this.makeParams()
				}
				this.getUserList(this.searchParams);
			},
			addForm(e) {
				uni.navigateTo({
					url: "/pages/users/uform/uform"
				});
			},
			makeParams() {
				this.searchParams = [{
						FieldName: 'UserName',
						Operation: "CONTAIN",
						ConditionValue: this.searchValue,
						Relationship: "OR"
					},
					{
						FieldName: 'Tel1',
						Operation: "CONTAIN",
						ConditionValue: this.searchValue,
						Relationship: "OR"
					},
					{
						FieldName: 'Tel2',
						Operation: "CONTAIN",
						ConditionValue: this.searchValue,
						Relationship: "OR"
					},
					{
						FieldName: 'UserCode',
						Operation: "CONTAIN",
						ConditionValue: this.searchValue,
						Relationship: "OR"
					},
					{
						FieldName: 'OrganizationName',
						Operation: "CONTAIN",
						ConditionValue: this.searchValue,
						Relationship: "OR"
					}
				];
			},
			doSearch(e) {
				switch (e.type) {
					case 'search':
						this.userList = [];
						this.makeParams();
						this.pageIndex = 0;
						this.getUserList(this.searchParams);
						break;
					case 'cancel':
						console.log('取消');
						this.calcelCheck();
						break;
					default:
						break;
				}
			},
			deleteArray(e) {
				var selectCodeList = "";
				this.userList.forEach((item) => {
					if (item.ischecked) {
						selectCodeList += item.UserCode + ',';
					}
				});
				if (selectCodeList.length <= 0) {
					uni.showToast({
						title: '没有选择'
					});
					return false;
				}
				selectCodeList = selectCodeList.substr(0, selectCodeList.length - 1);
				var paramJsonData = {
					strArr: selectCodeList
				};
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定要批量删除选中项？',
					success: function(ret) {
						if (ret.confirm) {
							console.log(selectCodeList.toString());
							_this.$mbservices.Request(_this.$webapi.deleteUserArray, "POST", paramJsonData, function(ret) {
								console.log(ret);
							}, function(err) {
								console.log(err);
							})
						}
					}
				})
			},
			showCity(e) {},
			itemClick(item) {
				if (this.checkModel) {
					return false;
				}
				uni.navigateTo({
					url: "/pages/users/udetail/udetail?param=" + JSON.stringify(item)
				})
			},
			onBackPress(e) {
				if (this.checkModel) {
					this.userList.forEach((item) => {
						item.isshowselect = false;
					})
				}
			},
			tapAllCheck(e) {
				if (this.allcheck) {
					this.userList.forEach((item) => {
						item.ischecked = false;
					})
					this.allcheck = false;
				} else {
					this.userList.forEach((item) => {
						item.ischecked = true;
					})
					this.allcheck = true;
				}
			},
			calcelCheck() {
				this.allcheck = false;
				this.checkModel = false;
				this.userList.forEach((item) => {
					item.isshowselect = false;
					item.ischecked = false;
				})
			},
			longpress(e) {
				this.checkModel = true;
				this.userList.forEach((item) => {
					item.isshowselect = true;
				})
			},
			trigger(e) {
				uni.navigateTo({
					url: "/pages/users/uform/uform"
				});
				return true;
			},
			// 滑动开始
			touchStart(e) {
				//选择状态不允许左滑
				if (this.checkModel) {
					return false;
				}
				// 获取移动距离，可以通过打印出e，然后分析e的值得出
				this.startX = e.mp.changedTouches[0].clientX;
			},
			// 滑动结束
			touchEnd(e, index) {
				//选择状态不允许左滑
				if (this.checkModel) {
					return false;
				}
				// 获取移动距离
				this.endX = e.mp.changedTouches[0].clientX;
				if (this.startX - this.endX > 40) {
					for (let i = 0; i < this.userList.length; i++) {
						this.userList[i].type = 0
					}
					this.userList[index].type = 1
				} else if (this.startX - this.endX < -40) {
					for (let i = 0; i < this.userList.length; i++) {
						this.userList[i].type = 0
					}
				}

			},

			//ColorUI
			// ListTouch触摸开始
			ListTouchStart(e) {
				this.listTouchStart = e.touches[0].pageX
			},

			// ListTouch计算方向
			ListTouchMove(e) {
				this.listTouchDirection = e.touches[0].pageX - this.listTouchStart > 30 ? 'right' : 'left'
			},

			// ListTouch计算滚动
			ListTouchEnd(e) {
				if (this.listTouchDirection == 'left') {
					this.modalName = e.currentTarget.dataset.target
				} else {
					this.modalName = null
				}
				this.listTouchDirection = null
			},


			// 点击回复原状
			recover(index) {
				this.userList[index].type = 0
			},
			getUserInfo() {
				// 调用登录接口
				wx.login({
					success: () => {
						wx.getUserInfo({
							success: (res) => {
								this.userInfo = res.userInfo
							}
						})
					}
				})
			},
			// 置顶
			top(index, e) {
				uni.navigateTo({
					url: '/pages/users/uform/uform?flag=modify&entity=' + JSON.stringify(this.userList[index])
				})
			},
			// 删除
			delect(index, e) {
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定要删除该人员信息?',
					success: function(e) {
						if (e.confirm) {
							_this.userList.splice(index, 1);
							_this.userList[index].UIStatus = "Delete";
							_this.$mbservices.Request(_this.$webapi.deleteUser,
								"POST", _this.userList[index],
								function(ret) {
									console.log("删除成功");
									console.log(ret);
								},
								function(ret) {
									console.log("删除失败");
									console.log(ret);
								})
						}
					}
				})
			}
		}
	}
</script>
<style>
	@import './ulist.css';

	page {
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
	}
</style>
<!-- <style scoped>
	@import './index';
	@import './header';
</style> -->

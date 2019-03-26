<template>
	<view v-if="isShow">
		<view class="lr-select-user-page">
			<view class="uni-card">
				<view class="uni-list">
					<block v-for="(item1,index1) in TreeData" :key="index1">
						<view class="uni-list-cell uni-collapse">
							<view class="uni-list-cell-navigate" :class="item1.cellactive" @longpress="actionSheetTap(item1)">
								<radio name="rad" :checked="item1.ischecked" @click="radioClick(item1)"><i class="eosfont" :class="item1.type==='Branch'?'icon-gongsi4':'icon-bumen'"
									 style="font-size: 18px;">{{item1.name}}</i></radio>
								<view @tap="collspClick(item1)" class="uni-navigate-right"><i class="eosfont" :class="item1.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
							</view>
							<view v-if="item1.isCollsp" class="uni-collapse-content" :style="{height:item1.isCollsp?'auto':'0px'}">
								<view>
									<view class="uni-list">
										<block v-for="(item2,index2) in item1.children" :key="index2">
											<view class="uni-list-cell uni-collapse">
												<view class="uni-list-cell-navigate" :class="item2.cellactive" @longpress="actionSheetTap(item2)">
													<radio name="rad" @click="radioClick(item2)" :checked="item2.ischecked"><i class="eosfont" :class="item2.type==='Branch'?'icon-gongsi4':'icon-bumen'"
														 style="font-size: 18px;">{{item2.name}}</i></radio>
													<view @tap="collspClick(item2)" class="uni-navigate-right"><i class="eosfont" :class="item2.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
												</view>
												<view v-if="item2.isCollsp" class="uni-collapse-content" :style="{height:item2.isCollsp?'auto':'0px'}">
													<view>
														<view class="uni-list">
															<block v-for="(item3,index3) in item2.children" :key="index3">
																<view class="uni-list-cell uni-collapse">
																	<view class="uni-list-cell-navigate" :class="item3.cellactive" @longpress="actionSheetTap(item3)">
																		<radio name="rad" @click="radioClick(item3)" :checked="item3.ischecked"><i class="eosfont" :class="item3.type==='Branch'?'icon-gongsi4':'icon-bumen'"
																			 style="font-size: 18px;">{{item3.name}}</i></radio>
																		<view @tap="collspClick(item3)" class="uni-navigate-right"><i class="eosfont" :class="item3.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
																	</view>
																	<view v-if="item3.isCollsp" class="uni-collapse-content" :style="{height:item3.isCollsp?'auto':'0px'}">
																		<view>
																			<view class="uni-list">
																				<block v-for="(item4,index4) in item3.children" :key="index4">
																					<view class="uni-list-cell uni-collapse">
																						<view class="uni-list-cell-navigate" :class="item4.cellactive" @longpress="actionSheetTap(item4)">
																							<radio name="rad" @click="radioClick(item4)" :checked="item4.ischecked"><i class="eosfont"
																								 :class="item4.type==='Branch'?'icon-gongsi4':'icon-bumen'" style="font-size: 18px;">{{item4.name}}</i></radio>
																							<view @tap="collspClick(item4)" class="uni-navigate-right"><i class="eosfont" :class="item4.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
																						</view>
																						<view v-if="item4.isCollsp" class="uni-collapse-content" :style="{height:item4.isCollsp?'auto':'0px'}">
																							<view>
																								<view class="uni-list">
																									<block v-for="(item5,index5) in item4.children" :key="index5">
																										<view class="uni-list-cell uni-collapse">
																											<view class="uni-list-cell-navigate" :class="item5.cellactive" @longpress="actionSheetTap1(item5)">
																												<radio name="rad" @click="radioClick(item5)" :checked="item5.ischecked"><i class="eosfont"
																													 :class="item5.type==='Branch'?'icon-gongsi4':'icon-bumen'" style="font-size: 18px;">{{item5.name}}</i></radio>
																												<view @tap="collspClick(item5)" class="uni-navigate-right"><i class="eosfont" :class="item5.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
																											</view>
																										</view>
																									</block>
																								</view>
																							</view>
																						</view>
																					</view>
																				</block>
																			</view>
																		</view>
																	</view>
																</view>
															</block>
														</view>
													</view>
												</view>
											</view>
										</block>
									</view>
								</view>
							</view>
						</view>
					</block>
				</view>
			</view>
		</view>
	</view>
</template>

<!-- 
Branch：分支机构 
Organization:部门
-->

<script>
	export default {
		data() {
			return {
				isShow: false,
				selectItem: {}
			};
		},
		props: {
			/* 数据源 */
			TreeData: {
				type: Array,
				default: []
			}
		},
		onLoad: function(e) {},
		methods: {
			ShowView() {
				this.isShow = true;
			},
			actionSheetTap(item) {
				uni.showActionSheet({
					itemList: ['添加', '编辑', '删除'],
					success: (e) => {
						this.$emit('trigger1', {
							'index': e.tapIndex,
							'item': item
						});
					}
				})
			},
			actionSheetTap1(item) {
				uni.showActionSheet({
					itemList: ['编辑', '删除'],
					success: (e) => {
						this.$emit('trigger2', {
							'index': e.tapIndex,
							'item': item
						});
					}
				})
			},
			collspClick(e) {
				e.isCollsp = !e.isCollsp;
			},
			radioClick(item) {
				this.initActive(this.TreeData);
				item.ischecked = !item.ischecked;
				if (item.ischecked) {
					item.cellactive = "uni-active";
				}
			},
			initActive(list) {
				for (var i = 0; i < list.length; i++) {
					list[i].cellactive = "";
					list[i].ischecked = false;
					if (list[i].children) {
						this.initActive(list[i].children);
					}
				}
			}
		}
	}
</script>

<style>
	@import '../common/lrmui.min.css';
	@import '../common/eosfont.css';


	.mx-mask {
		position: fixed;
		left: 0;
		top: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0);
		font-size: 16px;
		z-index: 1000;
		animation: fadeIn .2s 1;
	}

	.mx-modal {
		background: #fff;
		position: absolute;
		left: 5%;
		right: 5%;
		top: 50%;
		transform: translateY(-50%);
		color: #606266;
		border-radius: 6px;
		box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
		padding: 0 10px 10px 10px;
		box-sizing: border-box;
		text-align: center;
	}

	.list-collapse {
		padding-left: 36upx;
		box-sizing: border-box;
	}

	image {
		width: 100%;
	}

	.page-pd {
		padding: 36upx;
	}


	.uni-list-cell {
		justify-content: flex-start
	}

	.uni-list .label-3 {
		padding: 0;
	}
</style>

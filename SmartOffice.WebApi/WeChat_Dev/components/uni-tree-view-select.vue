<template>
	<view v-if="isShow">
		<custom bgColor="bg-gradual-pink">请选择部门</custom>
		<!-- 弹出层 -->
		<view class="uni-banner" style="background:#FFFFFF;">
			<view style="justify-content:flex-end;">
				<view style="justify-content:flex-end; text-align:center; padding:20upx;">
					<text>请选择上级部门</text>
				</view>
			</view>
			<view>
				<!-- 内容开始 -->
				<view class="lr-select-user-page">
					<view class="uni-card">
						<view class="uni-list">
							<block v-for="(item1,index1) in TreeData" :key="index1">
								<view class="uni-list-cell uni-collapse">
									<view class="uni-list-cell-navigate" :class="item1.cellactive">
										<radio name="rad" :checked="item1.ischecked" @click="radioClick(item1)"><i class="eosfont" :class="item1.type==='Branch'?'icon-gongsi4':'icon-bumen'"
											 style="font-size: 18px;">{{item1.name}}</i></radio>
										<view @tap="collspClick(item1)" class="uni-navigate-right"><i class="eosfont" :class="item1.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
									</view>
									<view v-if="item1.isCollsp" class="uni-collapse-content" :style="{height:item1.isCollsp?'auto':'0px'}">
										<view>
											<view class="uni-list">
												<block v-for="(item2,index2) in item1.children" :key="index2">
													<view class="uni-list-cell uni-collapse">
														<view class="uni-list-cell-navigate" :class="item2.cellactive">
															<radio name="rad" @click="radioClick(item2)" :checked="item2.ischecked"><i class="eosfont" :class="item2.type==='Branch'?'icon-gongsi4':'icon-bumen'"
																 style="font-size: 18px;">{{item2.name}}</i></radio>
															<view @tap="collspClick(item2)" class="uni-navigate-right"><i class="eosfont" :class="item2.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
														</view>
														<view v-if="item2.isCollsp" class="uni-collapse-content" :style="{height:item2.isCollsp?'auto':'0px'}">
															<view>
																<view class="uni-list">
																	<block v-for="(item3,index3) in item2.children" :key="index3">
																		<view class="uni-list-cell uni-collapse">
																			<view class="uni-list-cell-navigate" :class="item3.cellactive">
																				<radio name="rad" @click="radioClick(item3)" :checked="item3.ischecked"><i class="eosfont" :class="item3.type==='Branch'?'icon-gongsi4':'icon-bumen'"
																					 style="font-size: 18px;">{{item3.name}}</i></radio>
																				<view @tap="collspClick(item3)" class="uni-navigate-right"><i class="eosfont" :class="item3.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
																			</view>
																			<view v-if="item3.isCollsp" class="uni-collapse-content" :style="{height:item3.isCollsp?'auto':'0px'}">
																				<view>
																					<view class="uni-list">
																						<block v-for="(item4,index4) in item3.children" :key="index4">
																							<view class="uni-list-cell uni-collapse">
																								<view class="uni-list-cell-navigate" :class="item4.cellactive">
																									<radio name="rad" @click="radioClick(item4)" :checked="item4.ischecked"><i class="eosfont"
																										 :class="item4.type==='Branch'?'icon-gongsi4':'icon-bumen'" style="font-size: 18px;">{{item4.name}}</i></radio>
																									<view @tap="collspClick(item4)" class="uni-navigate-right"><i class="eosfont" :class="item4.isCollsp==false?'icon-jia':'icon-jianhao'"></i></view>
																								</view>
																								<view v-if="item4.isCollsp" class="uni-collapse-content" :style="{height:item4.isCollsp?'auto':'0px'}">
																									<view>
																										<view class="uni-list">
																											<block v-for="(item5,index5) in item4.children" :key="index5">
																												<view class="uni-list-cell uni-collapse">
																													<view class="uni-list-cell-navigate" :class="item5.cellactive">
																														<label name="rad" @click="msgShow(item5)">
																															&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
																															<i class="eosfont"
																															 :class="item5.type==='Branch'?'icon-gongsi4':'icon-bumen'" style="font-size: 18px;">{{item5.name}}</i></label>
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
				<!-- 内容结束 -->
			</view>
		</view>
		<view class="uni-mask"></view>
		<!-- 弹出层 -->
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
			msgShow(e){
				e.ischecked=false;
				uni.showModal({
					title:'操作提示',
					content:'最末级不允许做上级'
				})
			},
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
			collspClick(e) {
				e.isCollsp = !e.isCollsp;
			},
			radioClick(item) {
				this.initActive(this.TreeData);
				item.ischecked = !item.ischecked;
				if (item.ischecked) {
					item.cellactive = "uni-active";
				}
				this.$emit('trigger1', {
					item: item
				})
				this.isShow=false;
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


	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: scale(.8);
		}

		to {
			opacity: 1;
			transform: scale(1);
		}
	}

	/* 遮罩层 */
	.uni-mask {
		/* background: rgba(0, 0, 0, 0.6); */
		position: fixed;
		width: 100%;
		height: 100%;
		left: 0;
		top: 0;
		z-index: 1;
	}

	/* 弹出层形式的广告 */
	.uni-banner {
		width: 100%;
		height: 100%;
		position: fixed;
		left: 50%;
		top: 50%;
		/* background: #FFF; */
		/* border-radius: 10upx; */
		z-index: 99;
		transform: translate(-50%, -50%);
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

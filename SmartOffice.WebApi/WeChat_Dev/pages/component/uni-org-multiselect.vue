<template>
	<view class="mpvue-picker" @click.stop="stopClick">
		<view :class="{'pickerMask':showPicker}" catchtouchmove="true" @click.stop="stopClick"></view>
		<view class="mpvue-picker-content" :class="{'mpvue-picker-view-show':showPicker}" @click.stop="stopClick">
			<view class="page-body">
				<scroll-view class="nav-right" scroll-y :scroll-top="scrollTop" @scroll="scroll" :style="'height:'+height+'px'"
				 scroll-with-animation>
					<checkbox-group @change="checkboxChange">
						<view class="content">
							<label class="uni-flex uni-flex-item" :class="item.checked ? 'checkbox selectBox' : 'checkbox '" @click.stop="labelBtn(item)"
							 v-for="(item,index) in ThisArray" :key="item.value">
								<checkbox :value="item.value" :checked="item.checked" v-show="false" />{{item.name}}
							</label>
						</view>
					</checkbox-group>
				</scroll-view>
				<scroll-view class="nav-left" scroll-y :style="'height:'+height+'px'">
					<view class="nav-left-item"><button class="mini-btn" type="primary" size="mini" @click.stop="okSelect">完成选择</button></view>
					<view class="nav-left-item"><button class="mini-btn" type="primary" size="mini" @click.stop="closeWindow">关闭窗体</button></view>
					<view class="nav-left-item"><button class="mini-btn" type="primary" size="mini" @click.stop="goBack">返回上级</button></view>
					<view class="nav-left-item"><button class="mini-btn" type="primary" size="mini" @click.stop="getChilds">进入下级</button></view>
					<view class="nav-left-item"><button class="mini-btn" type="primary" size="mini" @click.stop="yesSelect">确定选择</button></view>
					<br />
					<view class="nav-left-item" style="margin-top: 20px;">
						<h4>已选择</h4>
					</view>
					<view class="nav-left-item-select" v-for="(item,index) in selectArray" :key="index" :value="item.code" @click.stop="deleteSelect(item)">{{item.name}}</view>
				</scroll-view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			/* isShow: {
				type: [String, Boolean],
				default: false
			} */
			ThisArray: {
				type: Array,
				default: []
			}
		},
		data() {
			return {
				categoryList: [],
				subCategoryList: [],
				selectArray: [],
				selectItem: {},
				height: 0,
				categoryActive: 0,
				scrollTop: 0,
				scrollHeight: 0,
				name: "七月_",
				showPicker: false
			}
		},
		methods: {
			deleteSelect(item) {
				var cache = [];
				this.selectArray.forEach((_item) => {
					if (_item.code != item.code) {
						cache.push(_item);
					}
				});
				this.selectArray = [];
				cache.forEach((_item) => {
					this.selectArray.push(_item);
				});
			},
			yesSelect(e) {
				//this.selectArray = [];
				var _this = this;
				this.ThisArray.forEach((item) => {
					if (item.checked) {
						var flag = false;
						_this.selectArray.forEach((_item) => {
							if (item.code === _item.code) {
								flag = true;
							}
						});
						if (!flag) {
							_this.selectArray.push(item);
						}
						//_this.selectItem = item;
					}
					/* else {
						//_this.selectItem = {};
						var cache = [];
						_this.selectArray.forEach((_item) => {
							if (item.code != _item.code) {
								cache.push(_item);
							}
						})
						_this.selectArray = [];
						cache.forEach((_item) => {
							_this.selectArray.push(_item);
						})
					} */
				});
			},
			goBack(e) {
				this.selectItem = {};
				this.$emit('goBack', this.ThisArray[0])
			},
			getChilds(e) {
				console.log(this.selectItem);
				if (this.isEmptyObject(this.selectItem)) {
					uni.showToast({
						title: '未选择'
					});
					return false;
				}
				if (this.selectItem.children.length <= 0) {
					uni.showToast({
						title: '无下级'
					})
					return false;
				}
				this.$emit('getChilds', this.selectItem);
				this.selectItem = {};
			},
			setSelectItem(item) {
				this.selectItem = item;
			},
			isEmptyObject(obj) {
				for (var key in obj) {
					return false
				};
				return true
			},
			stopClick() {
				console.log("stop");
				return false;
			},
			closeWindow(e) {
				this.selectArray = [];
				this.selectItem = {};
				this.showPicker = false;
				return false;
			},
			maskClick() {
				this.showPicker = false;
				console.log("近关闭");
				console.log(this.showPicker);
				return false;
			},
			showView() {
				this.showPicker = true;
				console.log('怎么回事儿');
				return false;
			},
			okSelect() {
				this.$emit('okSelect', {
					selectdata: this.selectArray
				});
				this.showPicker = false;
			},
			scroll(e) {
				this.scrollHeight = e.detail.scrollHeight;
			},
			categoryClickMain(categroy, index) {
				this.categoryActive = index;
				this.subCategoryList = categroy.subCategoryList;
				this.scrollTop = -this.scrollHeight * index;
			},
			labelBtn(item) {
				item.checked = !item.checked;
				if (item.checked) {
					this.selectItem = item
				} else {
					this.selectItem = {}
				}
				/* console.log(name, index, "nameindex")
				this.labelName = name
				if (this.labelDataList.join(',').indexOf(name) > -1) {
					this.labelList[index].checked = true
				} else {
					this.labelList[index].checked = false
				} */
			},
			checkboxChange: function(e) {
				this.labelDataList = e.detail.value
				console.log(e)
				console.log('checkbox发生change事件，携带value值为：' + e.detail.value)
				console.log(this.labelDataList, "labelDataList")
			}
		},
		onLoad: function() {
			this.height = uni.getSystemInfoSync().windowHeight;
		}
	}
</script>

<style>
	/* @import '../common/uni.css'; */
	/* @import '../common/eosfont.css'; */
	.page-body {
		display: flex;
	}

	.nav {
		display: flex;
		width: 100%;
	}

	.nav-left {
		width: 25%;
	}

	.nav-left-item {
		height: 60upx;
		margin-top: 2px;
		/* border-right: solid 1px #E0E0E0; */
		/* border-bottom: solid 1px #E0E0E0; */
		/* font-size: 30upx; */
		padding: 11upx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav-left-item-select {
		height: 50upx;
		margin-top: 5upx;
		border-top: solid 1px #E0E0E0;
		border-left: solid 1px #E0E0E0;
		border-right: solid 1px #E0E0E0;
		border-bottom: solid 1px #E0E0E0;
		font-size: 20upx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav-left-item-select:after {
		content: "\e62a";
		margin-right: 0px;
	}

	.nav-right {
		width: 78%;
	}

	.nav-right-item {
		width: 28%;
		height: 120upx;
		float: left;
		text-align: center;
		padding: 11upx;
		font-size: 28upx;
	}

	.nav-right-item image {
		width: 100upx;
		height: 100upx;
	}

	.active {
		color: #007AFF;
	}

	/* 遮罩层 */
	.pickerMask {
		position: fixed;
		z-index: 1000;
		top: 0;
		right: 0;
		left: 0;
		bottom: 0;
		background: rgba(254, 254, 254, 1);
	}

	.mpvue-picker-content {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		transition: all 0.3s ease;
		transform: translateY(100%);
		z-index: 3000;
		background: rgba(254, 254, 254, 1);
	}

	.mpvue-picker-view-show {
		transform: translateY(0);
	}

	/* 多选样式 */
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
</style>

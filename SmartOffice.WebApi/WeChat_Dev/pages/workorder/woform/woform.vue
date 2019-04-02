<template>
	<view>
		<custom bgColor="bg-gradual-pink">添加请假申请</custom>
		<form @submit="submitForm">
			<view class="cu-form-group margin-top">
				<view class="title">请假类型</view>
				<picker @change="bindPickerChange" :value="index" :range="array">
					<view class="picker">
						{{array[index]}}
					</view>
				</picker>
			</view>
			<view class="cu-form-group">
				<view class="title">时开始间</view>
				<ruiDatePicker fields="minute" start="2010-00-00 00:00" end="2030-12-30 23:59" :value="value" @change="bindChange"
				 @cancel="bindCancel"></ruiDatePicker>
			</view>
			<view class="cu-form-group">
				<view class="title">结束始间</view>
				<ruiDatePicker fields="minute" start="2010-00-00 00:00" end="2030-12-30 23:59" :value="value1" @change="bindChange1"
				 @cancel="bindCancel"></ruiDatePicker>
			</view>
			<view class="cu-form-group">
				<view class="title">请假时长</view>
				<view class="action">
					<view class="cu-tag round bg-orange light">{{datelong}}</view>
				</view>
			</view>
			<view class="cu-form-group">
				<view class="title">请假事由</view>
				<view class="action">
					<view>已输入({{Remarks.length}})个字符</view>
				</view>
			</view>
			<view class="cu-form-group">
				<textarea @input="inputKeyDown" :class="Remarks?'value':''" id="Remarks" name="Remarks" maxlength="-1" :disabled="modalName!=null"
				 placeholder-class='placeholder' data-placeholder="在此输入请假事由" :value="Remarks" />
			</view>
			<view class="cu-bar bg-white margin-top">
				<view class="action">
					选择图片
				</view>
				<view class="action">
					{{imageList.length}}/9
				</view>
			</view>
			<view class="cu-form-group">
				<view class="grid col-4 grid-square flex-sub">
					<view class="padding-xs bg-img" :style="'background-image:url(' + imageList[index].url +')'" v-for="(item,index) in imageList"
					 :key="index" @tap="previewImage" :data-url="imageList[index].url">
						<view class="cu-tag bg-red" @tap.stop="deleteImage(item)" :data-index="index">
							<text class='icon-delete'></text>
						</view>
					</view>
					<view class="padding-xs solids" @tap="chooseImage" v-if="imageList.length<9">
						<text class='icon-cameraadd'></text>
					</view>
				</view>
			</view>
			
			
			
			
			
			
			<!-- <view class="uni-input-group uni-common-mt" style="margin-bottom: 90px;">
				<view class="uni-input-row new-height">
					<label>
						请假类型
					</label>
					<view class="input-view">
						<picker @change="bindPickerChange" :value="index" :range="array">
							<view class="uni-input" style="text-align: center;">{{array[index]}}</view>
						</picker>
					</view>
				</view>
				<view class="uni-input-row">
					<label>开始时间</label>
					<view class="input-view">
						<ruiDatePicker fields="minute" start="2010-00-00 00:00" end="2030-12-30 23:59" :value="value" @change="bindChange"
						 @cancel="bindCancel"></ruiDatePicker>
					</view>
				</view>
				<view class="uni-input-row">
					<label>结束时间</label>
					<view class="input-view">
						<ruiDatePicker fields="minute" start="2010-00-00 00:00" end="2030-12-30 23:59" :value="value1" @change="bindChange1"
						 @cancel="bindCancel"></ruiDatePicker>
					</view>
				</view>
				<view class="uni-input-row">
					<label>请假时长</label>
					<view class="input-view">
						<text>{{datelong}}</text>
					</view>
				</view>
				<view class="uni-input-row">
					<label class="title">事由</label>
					<textarea placeholder="多行文本输入框" maxlength="-1" :disabled="modalName!=null" placeholder-class='placeholder' :class="textareaAValue?'value':''"
					 @input="textareaAInput"></textarea>
				</view>
				<view class="uni-input-row">
					<label>图片</label>
					<view class="input-view">
						<view class="uni-uploader">
							<view class="uni-uploader-head">
								<view class="uni-uploader-title" style="color:red;font-size: 10px;">长按删除图片</view>
								<view class="uni-uploader-info">{{imageList.length}}/9</view>
							</view>
							<view class="uni-uploader-body">
								<view class="uni-uploader__files">
									<block v-for="(image,index) in imageList" :key="index">
										<view class="uni-uploader__file">
											<image class="uni-uploader__img" :src="image.url" :data-src="image.url" @tap="previewImage" @longpress="deleteImage(image)"></image>
										</view>
									</block>
									<view class="uni-uploader__input-box">
										<view class="uni-uploader__input" @tap="chooseImage"></view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view> -->
			<view style="z-index: 888;background-color: rgb(240, 240, 240);">
				<view class="fab-box fab leftBottom" style="z-index: 889;background-color: rgb(240, 240, 240);">
					<button type="primary" style="width: 90%;margin-bottom: 0px;z-index: 891;" formType="submit">添&nbsp;&nbsp;&nbsp;&nbsp;加</button>
				</view>
			</view>
		</form>
	</view>
</template>

<script>
	import ruiDatePicker from '@/components/rattenking-dtpicker/rattenking-dtpicker.vue';
	var sourceType = [
		['camera'],
		['album'],
		['camera', 'album']
	]
	var sizeType = [
		['compressed'],
		['original'],
		['compressed', 'original']
	]
	export default {
		components: {
			// abc,
			ruiDatePicker
		},
		data() {
			const currentDate = this.getDate({
				format: true
			});
			let d = new Date();
			let datetime1 = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + " " + d.getHours() + ':' + d.getMinutes();
			return {
				array: ['年假', '事假', '病假', '调休', '产假', '陪产假', '婚嫁', '例假', '丧家', '哺乳假'],
				arrayValue: [{
					label: '年假',
					value: 'A'
				}, {
					label: '事假',
					value: 'C'
				}, {
					label: '病假',
					value: 'S'
				}, {
					label: '调休',
					value: 'L'
				}, {
					label: '产假',
					value: 'M'
				}, {
					label: '陪产假',
					value: 'P'
				}, {
					label: '婚假',
					value: 'R'
				}, {
					label: '例假',
					value: 'O'
				}, {
					label: '丧假',
					value: 'F'
				}, {
					label: '哺乳假',
					value: 'B'
				}],
				index: 0,
				date: "", //datetime1,
				enddate: "",
				time: '12:01',
				showPicker: false,
				themeColor: "",

				/*图片*/
				imageList: [],
				sourceTypeIndex: 2,
				sourceType: ['拍照', '相册', '拍照或相册'],
				sizeTypeIndex: 2,
				sizeType: ['压缩', '原图', '压缩或原图'],
				countIndex: 8,
				count: [1, 2, 3, 4, 5, 6, 7, 8, 9],
				value: this.getDate(),
				value1: this.getDate(),
				datelong: "自动计算时间差",
				datenum: 0,
				Remarks: "",
				modalName: null,
			};
		},
		computed: {
			startDate() {
				return this.getDate('start');
			},
			endDate() {
				return this.getDate('end');
			}
		},
		methods: {
			inputKeyDown(e) {
				this.Remarks = e.detail.value;
			},
			deleteImage(item) {
				console.log(item);
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定删除图片?',
					success: function(ret) {
						if (ret.confirm) {
							var ajaxParam = {
								path: item.retInfo[0].filePath
							};
							_this.$mbservices.Request(_this.$webapi.deleteImage, "POST", ajaxParam,
								function(res) {
									if (res.statusCode === 200) {
										var cache = [];
										_this.imageList.forEach((_item) => {
											if (_item != item) {
												cache.push(_item);
											}
										});
										_this.imageList = [];
										cache.forEach((_item) => {
											_this.imageList.push(_item);
										});
									} else {
										uni.showToast({
											title: '有异常',
											icon: 'none'
										})
									}
								},
								function(err) {
									console.log("删除失败");
									console.log(err);
								})
						}
					}
				})
			},
			submitForm(e) {
				console.log(e);
				var _this = this;
				uni.showModal({
					title: '操作提示',
					content: '确定提交申请?',
					success: function(ret) {
						if (ret.confirm) {
							uni.showLoading({
								title: '申请正在提交...'
							})
							/* 提交开始 */
							var imagePaths = "";
							_this.imageList.forEach((item) => {
								imagePaths += item.retInfo[0].filePath + "|";
							})
							imagePaths = imagePaths.length > 10 ? imagePaths.substr(0, imagePaths.length - 1) : imagePaths;
							console.log(_this.$mbservices.getEntityNum());
							var ajaxJson = {
								DocEntry: 1,
								DocNum: _this.$mbservices.getEntityNum(),
								Approve: "Y",
								ApproveStatus: "P",
								ApproveComments: "",
								CreatorId: parseInt(uni.getStorageSync('JSUserInfo').UserId),
								Canceled: "N",
								Closed: "N",
								DocStatus: "O",
								BeginDate: _this.value,
								EndDate: _this.value1,
								LeaveHours: _this.datenum,
								LeaveHoursText: _this.datelong,
								LeaveType: _this.arrayValue[_this.index].value,
								Cause: _this.Remarks,
								CauseImagePath: imagePaths
							};
							_this.$mbservices.Request(_this.$webapi.addLeaveEntity, "POST", ajaxJson, function(retsus) {
								setTimeout(function() {
									uni.hideLoading(false);
								}, 500);
								if (retsus.statusCode === 200) {
									uni.showToast({
										title: '添加成功',
										icon: 'none'
									})
								} else {
									uni.showToast({
										title: '有异常',
										icon: 'none'
									})
								}
							}, function(err) {
								console.log('失败回调');
								console.log(err);
								setTimeout(function() {
									uni.hideLoading(false);
								}, 500);
							})
							/* 提交结束 */
						}
					}
				})
			},
			bindChange(value) {
				this.value = value;
			},
			bindChange1(value) {
				var _this = this;
				this.$mbservices.calcuDateLong(this.value, value, function(ret) {
					console.log(ret);
					if (ret.status) {
						_this.value1 = value;
						_this.datelong = ret.data;
						//_this.datenum=ret.datenum;
						_this.datenum = ret.allhour;
					}
				});
			},
			getdate(e) {
				console.log(e);
			},
			onCancel(e) {
				console.log(e);
				switch (e.type) {
					case "start":
						this.date = e.data;
						break;
					case "end":
						this.enddate = e.data;
						break;
				}
				//this.date =e.data;//JSON.parse(e).data;
			},
			bindPickerChange: function(e) {
				console.log('picker发送选择改变，携带值为', e.target.value)
				this.index = e.target.value
			},
			bindDateChange: function(e) {
				this.date = e.target.value
			},
			bindTimeChange: function(e) {
				this.time = e.target.value
			},
			getDate(type) {
				const date = new Date();

				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();

				let hour = date.getHours();
				let minute = date.getMinutes();
				month = month > 9 ? month : '0' + month;;
				day = day > 9 ? day : '0' + day;
				hour = hour > 9 ? hour : '0' + hour;
				minute = minute > 9 ? minute : '0' + minute;
				return `${year}-${month}-${day} ${hour}:${minute}`;
			},
			onShowDatePicker() { //显示
				this.showPicker = true;
			},
			onSelected(data) { //选择
				console.log(data.value);
			},
			showSinglePicker(e) {
				console.log(e);
				this.$refs.abc.type = e.target.id;
				this.$refs.abc.show();
			},
			sourceTypeChange: function(e) {
				this.sourceTypeIndex = e.target.value
			},
			sizeTypeChange: function(e) {
				this.sizeTypeIndex = e.target.value
			},
			countChange: function(e) {
				this.countIndex = e.target.value;
			},
			chooseImage: async function() {
				if (this.imageList.length === 9) {
					let isContinue = await this.isFullImg();
					console.log("是否继续?", isContinue);
					if (!isContinue) {
						return;
					}
				}
				var _this = this;
				uni.chooseImage({
					sourceType: sourceType[this.sourceTypeIndex],
					sizeType: sizeType[this.sizeTypeIndex],
					count: this.imageList.length + this.count[this.countIndex] > 9 ? 9 - this.imageList.length : this.count[this.countIndex],
					success: (res) => {
						//this.imageList = this.imageList.concat(res.tempFilePaths);
						var imageSrc = res.tempFilePaths[0];
						res.tempFilePaths.forEach((item) => {
							/* 上传图片开始 */
							uni.uploadFile({
								url: _this.$webapi.uploadImages,
								header: {
									"Authorization": "bearer " + uni.getStorageSync('JSUserInfo').access_token
								},
								filePath: item,
								fileType: 'image',
								name: 'data',
								success: (res1) => {
									console.log('uploadImage success, res is:', res1)
									uni.showToast({
										title: '上传成功',
										icon: 'none',
										duration: 1000
									})
									this.imageSrc = imageSrc

									_this.imageList.push({
										retInfo: JSON.parse(res1.data),
										url: item
									});
								},
								fail: (err) => {
									console.log('uploadImage fail', err);
									uni.showModal({
										content: err.errMsg,
										showCancel: false
									});
								}
							});
							/* 上传图片结束 */
						})

					}
				})
			},
			isFullImg: function() {
				return new Promise((res) => {
					uni.showModal({
						content: "已经有9张图片了,是否清空现有图片？",
						success: (e) => {
							if (e.confirm) {
								this.imageList = [];
								res(true);
							} else {
								res(false)
							}
						},
						fail: () => {
							res(false)
						}
					})
				})
			},
			previewImage: function(e) {
				var current = e.target.dataset.src
				var imagePath = [];
				this.imageList.forEach((item) => {
					imagePath.push(item.url);
				})
				uni.previewImage({
					current: current,
					urls: imagePath
				})
			}
		},
		onUnload() {
			this.date = this.$refs.abc.selectDtime;

			this.imageList = [],
				this.sourceTypeIndex = 2;
			this.sourceType = ['拍照', '相册', '拍照或相册'];
			this.sizeTypeIndex = 2;
			this.sizeType = ['压缩', '原图', '压缩或原图'];
			this.countIndex = 8;
		},
		onUnload() {},
		destroyed(e) {
			var _this = this;
			this.imageList.forEach((_item) => {
				var ajaxParam = {
					path: _item.retInfo[0].filePath
				};
				_this.$mbservices.Request(_this.$webapi.deleteImage, "POST", ajaxParam,
					function(res) {
						console.log('页面销毁，删除服务器选中图片成功');
					},
					function(err) {
						console.log("删除失败");
						console.log(err);
					})
			})
		}
	}
</script>

<style>
	.cu-form-group .title {
		min-width: calc(4em + 15px);
	}


	/* .title {
		text-align: center;
		padding: 10px 0;
	} */
	.cell-pd {
		padding: 22upx 30upx;
	}

	.list-pd {
		margin-top: 50upx;
	}

	/* 重新定义列表高度 */
	.new-height {
		height: 30px !important;
	}

	/* 按钮 */
	.fab-box {
		position: fixed;
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 2;
		width: 100%;
		height: 110upx;
	}

	.fab-box.top {
		width: 60upx;
		height: 60upx;
		right: 30upx;
		bottom: 60upx;
		border: 1px #5989b9 solid;
		background: #6699cc;
		border-radius: 10upx;
		color: #fff;
		transition: all 0.3;
		opacity: 0;
	}

	.fab-box.active {
		opacity: 1;
	}

	.fab-box.fab {
		z-index: 10;
		height: 110upx;
	}

	.fab-box.fab.leftBottom {
		/* left: 30upx;*/
		bottom: 5upx;
		height: 110upx;
	}

	.fab-box.fab.leftTop {
		left: 30upx;
		top: 80upx;
		/* #ifdef H5 */
		top: calc(80upx + var(--window-top));
		/* #endif */
	}

	.fab-box.fab.rightBottom {
		right: 30upx;
		bottom: 60upx;
	}

	.fab-box.fab.rightTop {
		right: 30upx;
		top: 80upx;
		/* #ifdef H5 */
		top: calc(80upx + var(--window-top));
		/* #endif */
	}
</style>

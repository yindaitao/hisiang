<template>
	<view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<view class="uni-list-cell-left">
					请假类型
				</view>
				<view class="uni-list-cell-db">
					<picker @change="bindPickerChange" :value="index" :range="array">
						<view class="uni-input" style="text-align: center;">{{array[index]}}</view>
					</picker>
				</view>
			</view>
		</view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<view class="uni-list-cell-left">
					开始时间
				</view>
				<view class="uni-list-cell-db">
					<view id="start" class="uni-input" style="text-align: center;" @click="showSinglePicker">{{date}}</view>
				</view>
			</view>
		</view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<view class="uni-list-cell-left">
					结束时间
				</view>
				<view class="uni-list-cell-db">
					<view id="end" class="uni-input" style="text-align: center;" @click="showSinglePicker">{{enddate}}</view>
				</view>
			</view>
		</view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<view class="uni-list-cell-left">
					请假时长
				</view>
				<view class="uni-list-cell-db">
					<input class="uni-input" style="text-align: center;" placeholder="请假时长自动计算" />
				</view>
			</view>
		</view>
		<view class="uni-common-mt">
			<view class="uni-form-item uni-column">
				<view class="uni-list-cell-left title" style="text-align: left;">
					<h3>请假事由</h3>
				</view>
			</view>
		</view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<!-- <view class="uni-list-cell-left">
					请假事由
				</view> -->
				<view class="uni-list-cell-db">
					<textarea placeholder-style="color:#F76260" placeholder="在此输入请假原因" />
					</view>
			</view>
		</view>
		<view class="uni-common-mt">
			<view class="uni-form-item uni-column">
				<view class="uni-list-cell-left title" style="text-align: left;"><h3>图片</h3></view>
			</view>
		</view>
		<view class="uni-list">
			<view class="uni-list-cell">
				<!-- <view class="uni-list-cell-left">
					请假事由
				</view> -->
				<view class="uni-list list-pd">
					<view class="uni-list-cell cell-pd">
						<view class="uni-uploader">
							<view class="uni-uploader-head">
								<view class="uni-uploader-title"></view>
								<view class="uni-uploader-info">{{imageList.length}}/9</view>
							</view>
							<view class="uni-uploader-body">
								<view class="uni-uploader__files">
									<block v-for="(image,index) in imageList" :key="index">
										<view class="uni-uploader__file">
											<image class="uni-uploader__img" :src="image" :data-src="image" @tap="previewImage"></image>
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
			</view>
		</view>
		<br/><br/>
		<button type="primary">提交申请</button>
		<br/><br/>
		<abc ref="abc" @onCancel="onCancel"></abc>

		<!-- <uni-datetimepicker v-model="showPicker" init="2018-12-24 18:00:59" type="datetime" @selected="onSelected"></uni-datetimepicker> -->
		<!-- <uni-datetimepicker :themeColor="themeColor" ref="mpvuePicker" :mode="mode" :deepLength="deepLength" :pickerValueDefault="pickerValueDefault"
		  @onConfirm="onConfirm" @onCancel="onCancel" :pickerValueArray="pickerValueArray"></uni-datetimepicker> -->
	</view>
</template>

<script>
	// import MxDatepicker from "@/components/mx-datepicker/mx-datepicker.vue"
	import abc from "../../../components/uni-datetimepicker.vue"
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
			//MxDatepicker,
			abc
		},
		data() {
			const currentDate = this.getDate({
				format: true
			});
			let d = new Date();
			let datetime1 = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + " " + d.getHours() + ':' + d.getMinutes();
			return {
				array: ['年假', '事假', '病假', '调休', '产假', '陪产假', '婚嫁', '例假', '丧家', '哺乳假'],
				index: 0,
				date: "",//datetime1,
				enddate:"",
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
				count: [1, 2, 3, 4, 5, 6, 7, 8, 9]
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
			getdate(e) {
				console.log(e);
			},
			onCancel(e) {
				console.log(e);
				switch(e.type){
					case "start": 
					this.date=e.data;
					break;
					case "end":
					this.enddate=e.data;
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

				if (type === 'start') {
					year = year - 60;
				} else if (type === 'end') {
					year = year + 2;
				}
				month = month > 9 ? month : '0' + month;;
				day = day > 9 ? day : '0' + day;

				return `${year}-${month}-${day}`;
			},
			onShowDatePicker() { //显示
				this.showPicker = true;
			},
			onSelected(data) { //选择
				console.log(data.value);
			},
			showSinglePicker(e) {
				console.log(e);
				this.$refs.abc.type=e.target.id;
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
					uni.chooseImage({
						sourceType: sourceType[this.sourceTypeIndex],
						sizeType: sizeType[this.sizeTypeIndex],
						count: this.imageList.length + this.count[this.countIndex] > 9 ? 9 - this.imageList.length : this.count[this.countIndex],
						success: (res) => {
							this.imageList = this.imageList.concat(res.tempFilePaths);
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
					uni.previewImage({
						current: current,
						urls: this.imageList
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
		}
	}
</script>

<style>
	.title {
		text-align: center;
		padding: 10px 0;
	}
	.cell-pd {
		padding: 22upx 30upx;
	}
	
	.list-pd {
		margin-top: 50upx;
	}
</style>
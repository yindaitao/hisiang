<template>
	<view class="page">
		<form @submit="setNaivgationBarTitle">
		<view class="uni-common-mt" >
			<block v-for="(item,index) in formList" :key="index">
				<view class="uni-form-item uni-column">
					<view class="title">
						报销明细({{item.id}})
						<i v-if="formList.length!=1" class="eosfont1" style="float: right;color:red;" @tap="deleteOption(item)">删除</i>
					</view>
					<view class="uni-list">
						<view class="uni-list-cell" style="min-height: 51px;">
							<view class="uni-list-cell-left">
								报销金额(元)
							</view>
							<view class="uni-list-cell-db">
								<input @blur="imputBlur" @input="onKeyInput" v-bind:id="item.id" v-bind:name="item.id" type="digit" class="uni-input" style="text-align: right;" placeholder="请输入金额" :value="item.jine"/>
							</view>
						</view>
						<view id="start" class="uni-list-cell" hover-class="uni-list-cell-hover">
							<view class="uni-list-cell-navigate uni-navigate-right uni-navigate-badge">
								日期
								<picker v-bind:id="item.id" v-bind:name="item.id" mode="date" :value="item.itemDate" :start="startDate" :end="endDate" @change="bindDateChange">
									<view class="uni-input">{{item.itemDate}}</view>
								</picker>
							</view>
						</view>
						<view id="start" class="uni-list-cell" hover-class="uni-list-cell-hover">
							<view class="uni-list-cell-navigate uni-navigate-right uni-navigate-badge">
								报销类别
								<picker v-bind:id="item.id" v-bind:name="item.id" @change="bindPickerChange" :value="item.itemOptionIndex" :range="arrayType">
									<view class="uni-input">{{arrayType[item.itemOptionIndex]}}</view>
								</picker>
							</view>
						</view>
						<view class="uni-form-item uni-column">
							<view class="title">请假事由</view>
							<textarea @input="textareaInput" v-bind:id="item.id" v-bind:name="item.id" class="uni-input" placeholder="在此输入请假原因" style="min-height: 200upx;" :value="item.itemReason"/>
						</view>
					</view>		
				</view>
			</block>
			
		</view>
		<uni-view class="uni-card-link" style="text-align: center;min-height: 50upx;"><i class="icon icon-jia" @tap="addOption">增加&nbsp;&nbsp;报销明细</i></uni-view>
		<view class="uni-common-mt">
			<view class="uni-form-item uni-column">
				<view class="title">报销总金额:{{totalJine}}(元)</view>
			</view>
		</view>
		<view class="uni-list" style="margin-bottom: 130upx;position: absolute;">
			<view class="uni-common-mt">
				<view class="uni-form-item uni-column">
					<view class="uni-list-cell-left title" style="text-align: left;"><h3>图片</h3></view>
				</view>
			</view>
			<view class="uni-list-cell">
				<view class="uni-list list-pd">
					<view class="uni-list-cell cell-pd">
						<view class="uni-uploader">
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
		<view>
			<uni-view data-v-92102e30="" class="fab-box fab leftBottom">
				<uni-view data-v-92102e30="" class="fab-circle left" style="background-color: rgb(240, 240, 240);">
					&nbsp;<button type="primary" style="width: 90%;margin-bottom: 0px;" formType="submit">提交申请</button>&nbsp;
				</uni-view>
			</uni-view>
		</view>
	</form>
	</view>
</template>

<script>
	import abc from "../../../components/uni-datetimepicker.vue"
	import uniIcon from '@/components/uni-icon.vue'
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
			abc,
			uniIcon
		},
		watch:{
			showValue(val){
				console.log(val);
			}
		},
		data() {
			const currentDate = this.getDate({
				format: true
			});
			let d = new Date();
			let datetime1 = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + " " + d.getHours() + ':' + d.getMinutes();
			return {
				arrayType: ['选项一', '选项二', '选项三'],
				indexType: 0,
				date: "请选择",//datetime1,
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
				count: [1, 2, 3, 4, 5, 6, 7, 8, 9],
				formList:[{id:1,name:"张三",jine:"",itemDate:"请选择",itemOptionIndex:0,itemOptionText:"",itemReason:""}],
				totalJine:"0.00"
				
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
			setNaivgationBarTitle: function (e) {
				let title = e.detail.value.title
				console.log(this.formList);
				//this.formList.forEach(item=>{console.log(item.jine)})
			},
			onKeyInput: function(event) {
				this.formList[parseInt(event.target.id)-1].jine=event.detail.value;
				var _cache=0;
				this.formList.forEach(item=>{
					_cache=(parseFloat(item.jine)+parseFloat(_cache)).toFixed(2);
				});
				this.totalJine=_cache.toString();
			},
			textareaInput(e){
				this.formList[parseInt(e.target.id)-1].itemReason=e.detail.value;
			},
			imputBlur(e){
			},
			addOption(e){
				this.formList.push({id:this.formList.length+1,name:"",jine:"",itemDate:"请选择",itemOptionIndex:0,itemOptionText:this.arrayType[0],itemReason:""});
			},
			deleteOption(e){
				if(this.formList.length===1){return false;}
				var cache=new Array();
				this.formList.forEach(item=>{
					if(item.id!=e.id){cache.push(item);}
				});
				this.formList=[];var index=1;var _cache=0;
				cache.forEach(item=>{
					item.id=index;
					_cache=(parseFloat(item.jine===""?"0.00":item.jine)+parseFloat(_cache)).toFixed(2);
					this.formList.push(item);
					index++;
				});
				this.totalJine=_cache;
			},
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
				this.indexType = e.target.value;
				this.formList[parseInt(e.target.id)-1].itemOptionIndex=parseInt(e.target.value);
				this.formList[parseInt(e.target.id)-1].itemOptionText=this.arrayType[parseInt(e.target.value)];
			},
			bindDateChange: function(e) {
				//console.log(e);
				this.formList[parseInt(e.target.id) -1].itemDate=e.target.value;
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
				console.log(this.$refs.picker);
				//this.$refs.abc.type=e.target.id;
				//this.$refs.abc.show();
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

	.fab-circle {
		display: flex;
		justify-content: center;
		align-items: center;
		position: absolute;
		width: 100%;
		height: 110upx;
		background: #3c3e49;
		padding: 3upx;
		/* background: #5989b9; */
		/* border-radius: 50%; */
		box-shadow: 0 0 5px 2px rgba(0, 0, 0, 0.2);
		z-index: 11;
	}

	.fab-circle.left {
		left: 0;
	}

	.fab-circle.right {
		right: 0;
	}

	.fab-circle.top {
		top: 0;
	}

	.fab-circle.bottom {
		bottom: 0;
	}

	.fab-circle .icon-jia {
		color: #ffffff;
		font-size: 50upx;
		transition: all 0.3s;
	}

	.fab-circle .icon-jia.active {
		transform: rotate(135deg);
	}

	.fab-content {
		background: #6699cc;
		box-sizing: border-box;
		display: flex;
		border-radius: 100upx;
		overflow: hidden;
		box-shadow: 0 0 5px 2px rgba(0, 0, 0, 0.1);
		transition: all 0.2s;
		width: 110upx;
	}

	.fab-content.left {
		justify-content: flex-start;
	}

	.fab-content.right {
		justify-content: flex-end;
	}

	.fab-content.flexDirection {
		flex-direction: column;
		justify-content: flex-end;
	}

	.fab-content.flexDirectionStart {
		flex-direction: column;
		justify-content: flex-start;
	}

	.fab-content.flexDirectionEnd {
		flex-direction: column;
		justify-content: flex-end;
	}

	.fab-content .fab-item {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 110upx;
		height: 110upx;
		font-size: 24upx;
		color: #fff;
		opacity: 0;
		transition: opacity 0.2s;
	}

	.fab-content .fab-item.active {
		opacity: 1;
	}

	.fab-content .fab-item .content-image {
		width: 50upx;
		height: 50upx;
		margin-bottom: 5upx;
	}

	.fab-content .fab-item.first {
		width: 110upx;
	}

	@font-face {
		font-family: 'iconfont';
		src: url('https://at.alicdn.com/t/font_1028200_xhbo4rn58rp.ttf?t=1548214263520') format('truetype');
	}

	.icon {
		font-family: 'iconfont' !important;
		font-size: 16px;
		font-style: normal;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.icon-jia:before {
		content: '\e630';
	}

	.icon-arrow-up:before {
		content: '\e603';
	}
	
	/* 右侧图标 */
	.eosfontright {
		font-family: 'eosfont' !important;
		font-size: 21px;
		font-style: normal;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}
	.eosfontright-date:before{
		content: '\e6d0';
	}
	.eosfontright-type:before{
		content: '\e748';
	}
	
</style>

<template>
	<view class="page">
		<custom bgColor="bg-gradual-pink">付费申请</custom>
		<form @submit="setNaivgationBarTitle">
			<view class="uni-common-mt">
				<view class="uni-form-item uni-column">
					<!-- <view class="title">
							报销明细({{item.id}})
							<i v-if="formList.length!=1" class="eosfont1" style="float: right;color:red;" @tap="deleteOption(item)">删除</i>
						</view> -->
					<view class="uni-list">
						<view class="uni-form-item uni-column">
							<view class="title">付费事由</view>
							<textarea id="description" name="description" class="uni-input" placeholder="请输入付费事由" style="min-height: 200upx;"
							 :value="itemData.description" />
							</view>
							<view class="uni-list-cell" style="min-height: 51px;">
								<view class="uni-list-cell-left">
									付费金额(元)
								</view>
								<view class="uni-list-cell-db">
									<input id="jine" name="jine"  @input="onKeyInput" type="digit" class="uni-input" style="text-align: right;" placeholder="请输入金额" :value="itemData.jine"/>
								</view>
							</view>
							<view class="uni-list-cell" style="min-height: 1px;background-color:rgba(0,0,0,0);border-color: rgba(0,0,0,0);">
								<view class="uni-list-cell-left">
									大写
								</view>
								<view class="uni-list-cell-db uni-padding-wrap" style="text-align: right;">
									<text id="bigjine" name="bigjine" class="uni-input" style="text-align:right;" :value="itemData.bigjine">{{itemData.bigjine}}</text>
								</view>
							</view>
							<view id="start" class="uni-list-cell" hover-class="uni-list-cell-hover">
								<view class="uni-list-cell-navigate uni-navigate-right uni-navigate-badge">
									付款方式
									<picker id="invoice" name="invoice" @change="bindPickerChange" :value="itemData.invoiceindex" :range="arrayType">
										<view class="uni-input">{{arrayType[itemData.invoiceindex]}}</view>
									</picker>
								</view>
							</view>
							<view id="start" class="uni-list-cell" hover-class="uni-list-cell-hover">
								<view class="uni-list-cell-navigate uni-navigate-right uni-navigate-badge">
									支付日期
									<picker id="paydate" name="paydate" mode="date" :value="itemData.paydate" :start="startDate" :end="endDate" @change="bindDateChange">
										<view class="uni-input">{{itemData.paydate}}</view>
									</picker>
								</view>
							</view>
						<view class="uni-list-cell" style="min-height: 51px;">
							<view class="uni-list-cell-left">
								支付对象
							</view>
							<view class="uni-list-cell-db">
								<view class="with-fun">
									<input id="title" name="title" class="uni-input" style="text-align: right;" placeholder="请输入支付对象" :value="itemData.title" />
									<view class="uni-icon uni-icon-clear" v-if="false" @click="clearIcon"></view>
								</view>
							</view>
						</view>
						<view class="uni-list-cell" style="min-height: 51px;">
							<view class="uni-list-cell-left">
								开户行
							</view>
							<view class="uni-list-cell-db">
								<input id="supplier" name="supplier" class="uni-input" style="text-align: right;" placeholder="请输入开户行" :value="itemData.supplier"/>
							</view>
						</view>
						<view class="uni-list-cell" style="min-height: 51px;">
							<view class="uni-list-cell-left">
								银行账户
							</view>
							<view class="uni-list-cell-db">
								<input id="nameOrphone" name="nameOrphone" class="uni-input" style="text-align: right;" placeholder="请输入银行账户" :value="itemData.nameOrphone"/>
							</view>
						</view>
					</view>		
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
				arrayType: ['支票', '贷记', '电汇','汇票','现金','银行卡','其他'],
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
				formList:[{id:1,name:"张三",jine:"",itemDate:"请选择",itemOptionIndex:0,itemOptionText:"",itemReason:"",title:""}],
				totalJine:"0.00",
				bigNum:"",
				itemData:{title:"",description:"",jine:"",bigjine:"",supplier:"",nameOrphone:"",invoiceindex:0,invoicetext:"",paydate:"请选择",pics:[]}
				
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
			smalltoBIG(n){
				console.log("进来了")
			    var fraction = ['角', '分'];    
			    var digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];    
			    var unit = [ ['元', '万', '亿'], ['', '拾', '佰', '仟']  ];    
			    var head = n < 0? '欠': '';    
			    n = Math.abs(n);    
			  
			    var s = '';    
			  
			    for (var i = 0; i < fraction.length; i++)     
			    {    
			        s += (digit[Math.floor(n * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');    
			    }    
			    s = s || '整';    
			    n = Math.floor(n);    
			  
			    for (var i = 0; i < unit[0].length && n > 0; i++)     
			    {    
			        var p = '';    
			        for (var j = 0; j < unit[1].length && n > 0; j++)     
			        {    
			            p = digit[n % 10] + unit[1][j] + p;    
			            n = Math.floor(n / 10);    
			        }    
			        s = p.replace(/(零.)*零$/, '').replace(/^$/, '零')  + unit[0][i] + s;    
			    }    
			    return this.itemData.bigjine= head + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整');    
			},
			setNaivgationBarTitle: function (e) {
				let title = e.detail.value.title
				this.itemData.title=e.detail.value.title;
				this.itemData.description=e.detail.value.description;
				this.itemData.jine=e.detail.value.jine;
				this.itemData.supplier=e.detail.value.supplier;
				this.itemData.nameOrphone=e.detail.value.nameOrphone;
				
				console.log(this.itemData);
			},
			onKeyInput: function(event) {
				console.log(event)
				var _cache=parseFloat(event.detail.value).toFixed(2);
				/*小写转大写*/
				var fraction = ['角', '分'];    
				var digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];    
				var unit = [ ['元', '万', '亿'], ['', '拾', '佰', '仟']  ];    
				var head = _cache < 0? '欠': '';    
				_cache = Math.abs(_cache);
				var s = '';
				for (var i = 0; i < fraction.length; i++)     
				{
				    s += (digit[Math.floor(_cache * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');    
				}
				s = s || '整';
				_cache = Math.floor(_cache);
				for (var i = 0; i < unit[0].length && _cache > 0; i++)     
				{
				    var p = '';
				    for (var j = 0; j < unit[1].length && _cache > 0; j++)     
				    {
				        p = digit[_cache % 10] + unit[1][j] + p;    
				        _cache = Math.floor(_cache / 10);    
				    }    
				    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零')  + unit[0][i] + s;    
				}    
				this.itemData.bigjine= head + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整');  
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
				this.itemData.invoiceindex=e.target.value;
				this.itemData.invoicetext=this.arrayType[parseInt(e.target.value)];
			},
			bindDateChange: function(e) {
				//console.log(e);
				this.itemData.paydate=e.target.value;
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
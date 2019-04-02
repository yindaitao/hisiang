<template>
	<view class="page">
		<custom bgColor="bg-gradual-pink">人员添加</custom>
		<form @submit="setNaivgationBarTitle">
			<view class="uni-input-group uni-common-mt" style="margin-bottom: 90px;">
				<view class="uni-input-row" :class="{'disable-bgcolor':flag}">
					<label>编码</label>
					<view class="input-view">
						<input id="UserCode" :class="{'disable-bgcolor':flag}" :disabled="flag" name="UserCode" class="uni-input" style="text-align: right;"
						 placeholder="请输入编码" :value="itemData.UserCode" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>姓名</label>
					<view class="input-view">
						<input id="UserName" name="UserName" class="uni-input" style="text-align: right;" placeholder="请输入姓名" :value="itemData.UserName" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>电话1</label>
					<view class="input-view">
						<input id="Tel1" name="Tel1" class="uni-input" style="text-align: right;" placeholder="请输入电话" :value="itemData.Tel1" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>电话2</label>
					<view class="input-view">
						<input id="Tel2" name="Tel2" class="uni-input" style="text-align: right;" placeholder="请输入电话" :value="itemData.Tel2" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>生日</label>
					<view class="input-view">
						<!-- <view id="Birthday" Name="Birthday" class="uni-input">{{date}}</view> -->
						<!-- <input id="title" name="title" class="uni-input" style="text-align: right;" placeholder="请输入年龄" :value="itemData.Age" /> -->
						<picker id="Birthday" Name="Birthday" mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
							<view class="uni-input">{{date}}</view>
						</picker>
					</view>
				</view>
				<!-- <view class="uni-input-row">
					<label>年龄</label>
					<view class="input-view">
						<input id="Age" name="Age" class="uni-input" style="text-align: right;" placeholder="请输入年龄" :value="itemData.Age" />
					</view>
				</view> -->
				<view class="uni-input-row">
					<label>性别</label>
					<view>
						<radio-group name="Sex">
							<label>
								<radio value="M" :checked="itemData.IsMan" />男
							</label>
							<label>
								<radio value="W" :checked="!itemData.IsMan" />女
							</label>
						</radio-group>
					</view>
				</view>
				<view class="uni-input-row">
					<label>角色</label>
					<view @click="showSinglePicker">
						<!-- <picker id="invoice" name="invoice" @change="bindPickerChange" :value="itemData.invoiceindex" :range="arrayType" :range-key="itemData.invoiceindex">
							<view class="uni-input">{{arrayType[itemData.invoiceindex].name}}</view>
						</picker> -->
						<view class="uni-input">{{arrayType[itemData.invoiceindex].label}}</view>
					</view>
				</view>
				<view class="uni-input-row clearBorder" style="border: 0px;">
					<label>部门</label>
					<view @click.stop="showMultiSelect">
						<view class="uni-input">
							<view class="uni-icon uni-icon-plus"></view>
						</view>
						<orgMultiSelect ref="orgMultiSelect" @goBack="goBack" @getChilds="getChilds" @okSelect="okSelect" :ThisArray="thisArrayOrg"></orgMultiSelect>
					</view>
				</view>
				<view class="uni-input-row" style="text-align: center;" v-if="selectArray.length>0">
					<view style="flex-wrap: wrap;padding: 10upx;text-align: center;">
						<text id="Organization" name="Organization" class="selectOrg" v-for="(item,index) in selectArray" :key="index"
						 :value="item.name" @click="cancelSelectOrg(item)">{{item.name}}</text>
					</view>
				</view>
				<view class="uni-input-row clearBorder" style="border: 0px;">
					<label>住址</label>
					<view @click.stop="showMulLinkageThreePicker">
						<view class="uni-input">
							<text id="area" name="area">{{itemData.area}}</text>
						</view>
					</view>
				</view>
				<view class="uni-input-row">
					<label class="title">详细住址</label>
					<textarea @input="onKeyInput" id="Address" name="Address" placeholder="在此输入详细住址" style="border:0px rgba(0,0,0,0);text-align: right;"
					 :value="itemData.Address" />
					</view>
				<view class="uni-input-row">
					<label class="title">备注({{140-itemData.Remarks.length}}/140)</label>
					<textarea @input="onKeyInput1" id="Remarks" name="Remarks" placeholder="在此输入备注" style="min-height: 200upx;width: 100%;border:0px rgba(0,0,0,0)"
					 :value="itemData.Remarks" />
				</view>
			</view>
			<view style="z-index: 888;background-color: rgb(240, 240, 240);">
				<view class="fab-box fab leftBottom" style="z-index: 889;background-color: rgb(240, 240, 240);">
					<view class="fab-circle left" style="background-color: rgb(240, 240, 240);z-index: 890;">
					&nbsp;<button type="primary" style="width: 90%;margin-bottom: 0px;z-index: 891;" formType="submit" @submit="submitform">添&nbsp;&nbsp;&nbsp;&nbsp;加</button>&nbsp;
					</view>
				</view>
			</view>
		</form>
		<mpvue-picker :themeColor="themeColor" ref="mpvuePicker" :mode="selector" :deepLength="1" :pickerValueDefault="pickerValueDefault"
		 @onConfirm="onConfirm1" @onCancel="onCancel1" :pickerValueArray="arrayType"></mpvue-picker>
		<mpvue-city-picker :themeColor="themeColor" ref="mpvueCityPicker" :pickerValueDefault="cityPickerValueDefault"
		 @onCancel="onCancel" @onConfirm="onConfirm"></mpvue-city-picker>
	</view>
</template>

<script>
	import uniIcon from '@/components/uni-icon.vue'
	import orgMultiSelect from '@/components/uni-org-multiselect.vue'
	import mpvueCityPicker from '@/components/mpvue-citypicker/mpvueCityPicker.vue'
	import mpvuePicker from '@/components/mpvue-picker/mpvuePicker.vue';
	
	export default {
		components: {
			uniIcon,
			orgMultiSelect,
			mpvueCityPicker,
			mpvuePicker
		},
		data() {
			return {
				arrayType: [{value:'Ordinary',label:'普通用户'}, {value:'Supper',label:'超级用户'},{value:'PerAdmin',label:'人事行政'} ],
				allArrayOrg:[],
				thisArrayOrg:[],
				aimParentItem:{},
				selectArray:[],
				indexType: 0,
				date: "请选择",
				showPicker: false,
				remark:"",
				isShowSeleOrg:false,
				itemData:{invoiceindex:0,UserCode:"",UserName:"",Tel1:"",Tel2:"",Birthday:"",Age:"",Sex:"",invoice:"",area:"未选择",Address:"",Remarks:"",IsMan:true},
				/* 城市多选 */
				themeColor: '#007AFF',
				cityPickerValueDefault: [0, 0, 1],
				/* 单选角色 */
				pickerValueDefault: [0],
				/* 添加、编辑 */
				flag:false,
				/* 编辑实体 */
				editEntity:{},
				/* 区县选择返回值 */
				citySelect:{}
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
			showSinglePicker() {
				this.$refs.mpvuePicker.show()
			},
			bindDateChange: function(e) {
				this.date = e.target.value
			},
			onConfirm1(e) {
				console.log(e);
				//this.itemData.invoiceindex=e.
				this.itemData.invoiceindex=e.index[0];
			},
			onCancel1(e) {
				console.log(e)
			},
			onConfirm(e) {
				console.log(e);
				this.citySelect=e;
				this.itemData.area=e.label
			},
			onCancel(e) {
				console.log(e)
			},
			// 三级联动选择
			showMulLinkageThreePicker() {
				this.$refs.mpvueCityPicker.show()
			},
			cancelSelectOrg(item){
				var cache=[];
				this.selectArray.forEach((_item)=>{
					if(_item.code===item.code)
					{
						cache.push(_item);
					}
				});
				this.selectArray=[];
				cache.forEach((_item)=>{
					this.selectArray.push(_item);
				});
			},
			goBack(e){
				this.goBackArray(this.allArrayOrg,e);
				this.getBackAimArray(this.allArrayOrg);
			},
			getChilds(e){
				this.thisArrayOrg=[];
				this.getAimArray(this.allArrayOrg,e);
			},
			getBackAimArray(array){
				var _this=this;
				array.forEach((item)=>{
					if(item.code===_this.aimParentItem.code){
						_this.thisArrayOrg=array;
					}
					if(item.children.length>0){
						_this.getBackAimArray(item.children,_this.aimParentItem);
					}
				});
			},
			goBackArray(array,eitem){
				var _this=this;
				array.forEach((item)=>{
					item.checked=false;
					if(item.code===eitem.parent)
					{
						_this.aimParentItem=item;
					}
					if(item.children.length>0){
						_this.goBackArray(item.children,eitem);
					}
				});
			},
			getAimArray(array,eitem){
				if(!array){
					return false;
				}
				var _this=this;
				array.forEach((item)=>{
					if(eitem.code===item.code){
						_this.thisArrayOrg=item.children;
						return true;
					}
					if(item.children.length > 0){
						_this.getAimArray(item.children,eitem);
					}
				})
			},
			okSelect(e){
				this.selectArray=e.selectdata;
			},
			showMultiSelect(e){
				this.thisArrayOrg=[];
				this.allArrayOrg=[];
				var _this=this;
				this.$mbservices.Request(this.$webapi.getTreeList,'POST',{},function(ret){
					ret.data.forEach((item)=>{
						item.checked=false;
						_this.allArrayOrg.push(item);
					});
					_this.thisArrayOrg=_this.allArrayOrg;
					_this.$refs.orgMultiSelect.showView();
				},function(){});
			},
			setNaivgationBarTitle: function (e) {
				console.log(e);
				var ajaxJson={
					Activated: "Yes",
					ConfirmPwd: "1q2w",
					CompanyId:"1",
					Sex:e.detail.value.Sex,
					OrganizationCode: this.selectArray[0].code,
					OrganizationName: this.selectArray[0].name,
					Password: "56b0fbc82e5050909a1fbd10de711dbd",
					PasswordMask: "1q2w",
					Remarks: e.detail.value.Remarks,
					Status: false,
					UIStatus: "New",
					UserCode: e.detail.value.UserCode,
					UserName: e.detail.value.UserName,
					Birthday:this.date,
					Address:e.detail.value.Address,
					Tel1:e.detail.value.Tel1,
					Tel2:e.detail.value.Tel2,
					ProvinceCode:this.citySelect.provinceCode,
					Province:this.citySelect.province,
					CityCode:this.citySelect.cityCode,
					City:this.citySelect.city,
					DistrictCode:this.citySelect.areaCode,
					District:this.citySelect.area,
					AreaIndex:'['+[this.citySelect.value[0],this.citySelect.value[1],this.citySelect.value[2]].toString()+']',
					RoleType:this.arrayType[this.itemData.invoiceindex].label
				}
				if(this.flag){
					this.editEntity.UIStatus="Modify";
					this.editEntity.Sex=e.detail.value.Sex;
					this.editEntity.OrganizationCode=this.selectArray[0].code;
					this.editEntity.OrganizationName=this.selectArray[0].name;
					this.editEntity.Remarks=e.detail.value.Remarks;
					this.editEntity.UserName= e.detail.value.UserName;
					this.editEntity.Birthday=this.date;
					this.editEntity.Address=e.detail.value.Address;
					this.editEntity.Tel1=e.detail.value.Tel1;
					this.editEntity.Tel2=e.detail.value.Tel2;
					this.editEntity.ProvinceCode="";
					this.editEntity.Province=this.citySelect.province;
					this.editEntity.CityCode=this.citySelect.cityCode;
					this.editEntity.City=this.citySelect.city;
					this.editEntity.DistrictCode=this.citySelect.areaCode;
					this.editEntity.District=this.citySelect.area;
					this.editEntity.RoleType=this.arrayType[this.itemData.invoiceindex].label;
				}
				var _this=this;
				uni.showModal({
					title:'操作提示',
					content:this.flag?'确定提交修改?':'确定添加?',
					success:function(ret){
						if(ret.confirm)
						{
							console.log(ajaxJson);
							_this.$mbservices.Request(_this.$webapi.deleteUser,"POST",_this.flag?_this.editEntity:ajaxJson,function(ret){
								uni.showToast({
									title:_this.flag?'修改成功':'添加成功?'
								})
							},function(err){
								uni.showToast({
									title:_this.flag?'修改失败':'添加失败?'
								})
							});
						}
					}
				})
			},
			onKeyInput1(e){
				this.itemData.Remarks=e.detail.value;
			},
			onKeyInput: function(event) {
				this.itemData.Address=event.detail.value;
			},
			textareaInput(e){
				this.formList[parseInt(e.target.id)-1].itemReason=e.detail.value;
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
			bindPickerChange: function(e) {
				this.itemData.invoiceindex=e.target.value;
				this.itemData.invoicetext=this.arrayType[parseInt(e.target.value)];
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
			}
		},
		onLoad(e) {
			if(e.flag=="modify"){
				this.flag=true;
				this.editEntity=JSON.parse(e.entity);
				this.itemData.UserCode=this.editEntity.UserCode;
				this.itemData.UserName=this.editEntity.UserName;
				this.itemData.Tel1=this.editEntity.Tel1;
				this.itemData.Tel2=this.editEntity.Tel2;
				this.itemData.Birthday=this.editEntity.Birthday;
				this.date=this.editEntity.Birthday;
				this.cityPickerValueDefault=JSON.parse(this.editEntity.AreaIndex);
				this.itemData.area=this.editEntity.Province+'-'+this.editEntity.City+'-'+this.editEntity.District;
				this.itemData.Address=this.editEntity.Address;
				this.itemData.Remarks=this.editEntity.Remarks;
				this.selectArray=[{name:this.editEntity.OrganizationName,code:this.editEntity.OrganizationCode}];
				if(this.editEntity.Sex==="Woman")
				{
					this.itemData.IsMan=false;
				}
				if(this.editEntity.Sex==="Man"){
					this.itemData.IsMan=true;
				}
				if(this.editEntity.RoleType==='普通用户')
				{
					this.itemData.invoiceindex=0;
					this.pickerValueDefault=[0];
				}
				if(this.editEntity.RoleType==='超级用户')
				{
					this.itemData.invoiceindex=1;
					this.pickerValueDefault=[1];
				}
				if(this.editEntity.RoleType==='人事行政')
				{
					this.itemData.invoiceindex=2;
					this.pickerValueDefault=[2];
				}
				this.citySelect.provinceCode=this.editEntity.ProvinceCode;
				this.citySelect.province=this.editEntity.Province;
				this.citySelect.cityCode=this.editEntity.CityCode;
				this.citySelect.city=this.editEntity.City;
				this.citySelect.areaCode=this.editEntity.DistrictCode;
				this.citySelect.area=this.editEntity.District;
				this.citySelect.value=JSON.parse(this.editEntity.AreaIndex);
			}
			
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
	
	.text{
		border: 1px #0062CC solid;
		flex-wrap: wrap;
		min-height: 30upx;
		border-radius: 3upx;
	}
	.clearBorder{
		border: 0px !important;
	}
	
	/* 已选择部门 */
	.selectOrg{
		border: 0px;
		border-radius: 5px;
		background-color: #C0C0C0;
		color: #222222;
		line-height: 50px;
		height: 50px;
		margin-right: 2px;
		word-wrap: normal;
		padding: 5px;
	}
	.selectOrg .iconss{
		z-index: 99;
		top: -12upx;
		right: -12upx;
	}
	.disable-bgcolor{
		background-color:#E0E0E0;
	}
</style>

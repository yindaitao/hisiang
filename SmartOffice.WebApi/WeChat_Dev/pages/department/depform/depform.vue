<template>
	<view class="page">
		<custom bgColor="bg-gradual-pink">部门添加</custom>
		<form @submit="formSubmit">
			<view class="uni-input-group uni-common-mt" style="margin-bottom: 90px;">
				<view class="uni-input-row">
					<label>上级机构</label>
					<view class="input-view" @click="selectOrg">
						<label id="parenttext" name="parenttext">{{itemData.title1}}</label>
					</view>
				</view>
				<view class="uni-input-row">
					<label>机构性质</label>
					<view>
						<picker id="invoice" name="invoice" @change="bindPickerChange" :value="invoiceindex" :range="arrayType">
							<view class="uni-input">{{arrayType[invoiceindex]}}</view>
						</picker>
					</view>
				</view>
				<view class="uni-input-row">
					<label>机构编码</label>
					<view class="input-view">
						<input id="code" :disabled="editFlag==='modify'" name="code" class="uni-input" style="text-align: right;" placeholder="请输入机构编码" :value="itemData.code" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>机构名称</label>
					<view class="input-view">
						<input id="name" name="name" class="uni-input" style="text-align: right;" placeholder="请输入机构名称" :value="itemData.name" />
					</view>
				</view>
				<view class="uni-input-row">
					<label>是否可用</label>
					<view>
						<radio-group name="radio">
							<label>
								<radio value="1" :checked="itemData.ckYes" />是
							</label>
							<label>
								<radio value="0" :checked="itemData.ckNo" />否
							</label>
						</radio-group>
					</view>
				</view>
				<view class="uni-form-item uni-column">
					<label class="title">备注({{140-itemData.description.length}}/140)</label>
					<view>
						<textarea @input="onKeyInput1" id="description" name="description" class="uni-input" placeholder="在此输入备注" style="min-height: 200upx;"
						 :value="itemData.description" />
						</view>
				</view>
			</view>
			<view class="glance-shop-cart-order">
				<!-- 立即下单 -->
				<button class="glance-shop-cart-create-order" formType="submit">提&nbsp;&nbsp;交</button>
			</view>
		</form>
		<unitree ref="unitree" @trigger1="trigger1" :TreeData="orgTreeList"></unitree>
	</view>
</template>

<script>
	import unitree from '@/components/uni-tree-view-select.vue';
	export default {
		onLoad: function(e) {
			var item=JSON.parse(e.param);
			if(e.flag==="add"){
				this.itemData.title1=item.name;
				this.itemData.parentid=item.code;
			}
			if(e.flag==="modify"){
				var ajaxJSON={
					type:'Search',
					Parameter:{
						LoadChildren:'NoLoad',
						Conditions:[
							{FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND"},
							{FieldName: "Code", Operation: "EQUAL", ConditionValue: item.code}
						]
					}
				};
				var _this=this;
				this.$mbservices.Request(this.$webapi.getOrgList,'POST',ajaxJSON,function(rett){
					if(rett.data.length>0)
					{
						uni.showToast({
							title:'获取数据失败,请重试'
						});
						return false;
					}
					_this.updateItem=rett.data.data[0];
					/* 实体赋值 */
					_this.itemData.title1=_this.updateItem.ParentName;
					_this.itemData.parentid=_this.updateItem.ParentCode;
					_this.itemData.code=_this.updateItem.Code;
					_this.itemData.name=_this.updateItem.Name;
					_this.itemData.description=_this.updateItem.Remarks;
					if(_this.updateItem.Activated===1){_this.itemData.ckYes=true;}
					if(_this.updateItem.Activated===0){_this.itemData.ckNo=true;}
					if(_this.updateItem.OrganizationType==="Department"){_this.invoiceindex=0;}
					if(_this.updateItem.OrganizationType==="Branch"){
						_this.invoiceindex=1;
					}
				},function(ret){
					console.log("失败回来");
					console.log(ret);
				});
				this.editFlag="modify";
			}
			var _this = this;
			this.$basemodel.downLoadSaveOrgTreeList(function(result) {
				if (!result) {
					uni.showModal({
						title: '操作提示',
						content: '获取组织架构失败，请假查网络'
					});
					return false;
				}
				var list = result;
				_this.foreachList(list);
				_this.orgTreeList = list;
			});
		},
		components:{unitree},
		computed: {},
		// 关闭购物车前 存入缓存
		beforeDestroy: function() {
			// 购物车数据更新缓存
			try {
				uni.setStorageSync('cart', this.cart);
			} catch (e) {
				// error
			}
		},
		data() {
			return {
				itemData:{title1:"请选择上级部门(公司)",title:"",description:"",parentid:"",OrganizationType:"",name:"",code:"",invoiceindex:0,invoicetext:"",pics:[],"ckYes":true,"ckNo":false},
				arrayType: ['部门','公司'],
				orgTreeList:[],
				remark:"",
				invoiceindex:0,
				editFlag:"add",
				updateItem:{}
			};
		},
		methods: {
			onKeyInput1(e){
				this.itemData.description=e.detail.value;
			},
			formSubmit(e){
				var userinfo=JSON.parse(uni.getStorageSync('JSUserInfo').User);
				if(this.arrayType[this.invoiceindex]==="部门"){this.itemData.OrganizationType="D"}
				if(this.arrayType[this.invoiceindex]==="公司"){this.itemData.OrganizationType="B"}
				var ajaxJson={
					"ObjType":"Organization",
					"Activated":parseInt(e.detail.value.radio),
					"CreatorId":userinfo.UserId,
					"Remarks":e.detail.value.description,
					"Code":e.detail.value.code,
					"Name":e.detail.value.name,
					"ParentCode":this.itemData.parentid,
					"CompanyId":"",
					"OrganizationType":this.itemData.OrganizationType
				};
				if(this.editFlag==="modify"){
				    this.updateItem.ParentId=this.itemData.parentid;
					this.updateItem.ParentCode=this.itemData.parentid;
					this.updateItem.OrganizationType=this.itemData.OrganizationType;
					this.updateItem.Name=e.detail.value.name;
					this.updateItem.Activated=parseInt(e.detail.value.radio);
					this.updateItem.Remarks=e.detail.value.description;
					this.updateItem.UIStatus="Modify";
					ajaxJson={};
					ajaxJson=this.updateItem;
				}
				var _this=this;
				uni.showModal({
					title:'操作提示',
					content:'确定提交信息?',
					success:function(e) {
						if(e.confirm){
							/* 提交数据开始 */
							_this.$mbservices.Request(_this.$webapi.submitOrgForm,"POST",ajaxJson,function(ret){
								uni.showToast({
									title:_this.editFlag==='add'?'添加成功':'修改成功'
								})
							},function(ret){
								console.log(ret);
							})
							/* 提交数据结束 */
						}
					}
				})
			},
			foreachList(list) {
				var _this = this;
				list.forEach((item) => {
					item.cellactive = "";
					item.isCollsp = false;
					item.leftIcon = "arrowright";
					item.hasChild = item.children.length > 0 ? true : false;
					item.ischecked = false;
					if (item.children.length > 0) {
						_this.foreachList(item.children);
					}
				});
			},
			trigger1(e){
				this.itemData.title1=e.item.name;
				this.itemData.parentid=e.item.code;
			},
			selectOrg(e){
				this.$refs.unitree.ShowView();
			},
			bindPickerChange(e){
				this.invoiceindex=parseInt(e.detail.value);
			}
		}

	}
</script>

<style>
	@import './deplist';
</style>

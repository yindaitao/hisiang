/**************************************************************
    MagicBox自动生成
    "FixedAssets" - 资产主数据
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        
    },
});
define([], function () {
    var entityModel = function () {
		//数据model
		var myModel = this;

		//Model状态
		myModel.Status = ko.observable(false);
		
		//资产图片存储
		myModel.FixedAssetImageLine = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
			//编码
			self.AssetCode = ko.observable(entity.AssetCode);
			self.AssetCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetCode, "beforeChange");
			self.AssetCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetCode);
			
			//行号
			self.LineNum = ko.observable(entity.LineNum);
			self.LineNum.subscribe(function (oldValue) {
				//todo
			}, self.LineNum, "beforeChange");
			self.LineNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineNum);
			
			//顺序号
			self.VisibleOrder = ko.observable(entity.VisibleOrder);
			self.VisibleOrder.subscribe(function (oldValue) {
				//todo
			}, self.VisibleOrder, "beforeChange");
			self.VisibleOrder.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VisibleOrder);
			
			//对象
			self.ObjectType = ko.observable(entity.ObjectType);
			self.ObjectType.subscribe(function (oldValue) {
				//todo
			}, self.ObjectType, "beforeChange");
			self.ObjectType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjectType);
			
			//数据版本
			self.Version = ko.observable(entity.Version);
			self.Version.subscribe(function (oldValue) {
				//todo
			}, self.Version, "beforeChange");
			self.Version.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Version);
			
			//备注
			self.Remarks = ko.observable(entity.Remarks);
			self.Remarks.subscribe(function (oldValue) {
				//todo
			}, self.Remarks, "beforeChange");
			self.Remarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Remarks);
			
			//付费的客户公司
			self.CompanyId = ko.observable(entity.CompanyId);
			self.CompanyId.subscribe(function (oldValue) {
				//todo
			}, self.CompanyId, "beforeChange");
			self.CompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CompanyId);

			//上传时间
			self.UploadDate = ko.observable(entity.UploadDate);
			self.UploadDate.subscribe(function (oldValue) {
				//todo
			}, self.UploadDate, "beforeChange");
			self.UploadDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UploadDate);

			//上传人Id
			self.UploadUserId = ko.observable(entity.UploadUserId);
			self.UploadUserId.subscribe(function (oldValue) {
				//todo
			}, self.UploadUserId, "beforeChange");
			self.UploadUserId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UploadUserId);

			//上传人名称
			self.UploadUser = ko.observable(entity.UploadUser);
			self.UploadUser.subscribe(function (oldValue) {
				//todo
			}, self.UploadUser, "beforeChange");
			self.UploadUser.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UploadUser);

			//附件名称
			self.ImgName = ko.observable(entity.ImgName);
			self.ImgName.subscribe(function (oldValue) {
				//todo
			}, self.ImgName, "beforeChange");
			self.ImgName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ImgName);

			//附件路径
			self.Imgs = ko.observable(entity.Imgs);
			self.Imgs.subscribe(function (oldValue) {
				//todo
			}, self.Imgs, "beforeChange");
			self.Imgs.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Imgs);
					
			//UI状态
			self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
					self.Status(false);
                    myModel.Status(false);
                }
                else {
					self.Status(true);
                    myModel.Status(true);
                }
            }, self.UIStatus);

			/***************************************************************************/
			
			/***************************************************************************/
		};
		
		//折旧运行明细
		myModel.FixedAssetDepreclationLine = function (entity) {
			var self = this;

			self.Status = ko.observable(false);


			//编码
			self.AssetCode = ko.observable(entity.AssetCode);
			self.AssetCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetCode, "beforeChange");
			self.AssetCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetCode);

			//资产名称
			self.AssetName = ko.observable(entity.AssetName);
			self.AssetName.subscribe(function (oldValue) {
				//todo
			}, self.AssetName, "beforeChange");
			self.AssetName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetName);

			//行号
			self.LineNum = ko.observable(entity.LineNum);
			self.LineNum.subscribe(function (oldValue) {
				//todo
			}, self.LineNum, "beforeChange");
			self.LineNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineNum);

			//对象
			self.ObjectType = ko.observable(entity.ObjectType);
			self.ObjectType.subscribe(function (oldValue) {
				//todo
			}, self.ObjectType, "beforeChange");
			self.ObjectType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjectType);

			//顺序号
			self.VisibleOrder = ko.observable(entity.VisibleOrder);
			self.VisibleOrder.subscribe(function (oldValue) {
				//todo
			}, self.VisibleOrder, "beforeChange");
			self.VisibleOrder.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VisibleOrder);

			//数据版本
			self.Version = ko.observable(entity.Version);
			self.Version.subscribe(function (oldValue) {
				//todo
			}, self.Version, "beforeChange");
			self.Version.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Version);

			//备注
			self.Remarks = ko.observable(entity.Remarks);
			self.Remarks.subscribe(function (oldValue) {
				//todo
			}, self.Remarks, "beforeChange");
			self.Remarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Remarks);

			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineStatus);

			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);

			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);

			//付费的客户公司
			self.CompanyId = ko.observable(entity.CompanyId);
			self.CompanyId.subscribe(function (oldValue) {
				//todo
			}, self.CompanyId, "beforeChange");
			self.CompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CompanyId);

			//会计年度
			self.AcctYear = ko.observable(entity.AcctYear);
			self.AcctYear.subscribe(function (oldValue) {
				//todo
			}, self.AcctYear, "beforeChange");
			self.AcctYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctYear);

			//会计期间
			self.AcctPeriod = ko.observable(entity.AcctPeriod);
			self.AcctPeriod.subscribe(function (oldValue) {
				//todo
			}, self.AcctPeriod, "beforeChange");
			self.AcctPeriod.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctPeriod);

			//折旧金额
			self.DepreciationAmount = ko.observable(entity.DepreciationAmount);
			self.DepreciationAmount.subscribe(function (oldValue) {
				//todo
			}, self.DepreciationAmount, "beforeChange");
			self.DepreciationAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DepreciationAmount);

			//结转金额
			self.CarryoverAmount = ko.observable(entity.CarryoverAmount);
			self.CarryoverAmount.subscribe(function (oldValue) {
				//todo
			}, self.CarryoverAmount, "beforeChange");
			self.CarryoverAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CarryoverAmount);

			//折旧运行日期
			self.DepreclationDate = ko.observable(entity.DepreclationDate);
			self.DepreclationDate.subscribe(function (oldValue) {
				//todo
			}, self.DepreclationDate, "beforeChange");
			self.DepreclationDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DepreclationDate);


			//UI状态
			self.UIStatus = ko.observable(entity.UIStatus);
			self.UIStatus.subscribe(function (oldValue) {
				//todo
			}, self.UIStatus, "beforeChange");
			self.UIStatus.subscribe(function (newValue) {
				if (newValue === "Original") {
					self.Status(false);
					myModel.Status(false);
				}
				else {
					self.Status(true);
					myModel.Status(true);
				}
			}, self.UIStatus);

			/***************************************************************************/

			/***************************************************************************/
		};


		//分摊指定明细
		myModel.FixedAssetDividingLine = function (entity) {
			var self = this;

			self.Status = ko.observable(false);


			//资产编码
			self.AssetCode = ko.observable(entity.AssetCode);
			self.AssetCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetCode, "beforeChange");
			self.AssetCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetCode);

			//行号
			self.LineNum = ko.observable(entity.LineNum);
			self.LineNum.subscribe(function (oldValue) {
				//todo
			}, self.LineNum, "beforeChange");
			self.LineNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineNum);

			//对象
			self.ObjectType = ko.observable(entity.ObjectType);
			self.ObjectType.subscribe(function (oldValue) {
				//todo
			}, self.ObjectType, "beforeChange");
			self.ObjectType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjectType);

			//顺序号
			self.VisibleOrder = ko.observable(entity.VisibleOrder);
			self.VisibleOrder.subscribe(function (oldValue) {
				//todo
			}, self.VisibleOrder, "beforeChange");
			self.VisibleOrder.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VisibleOrder);

			//数据版本
			self.Version = ko.observable(entity.Version);
			self.Version.subscribe(function (oldValue) {
				//todo
			}, self.Version, "beforeChange");
			self.Version.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Version);

			//备注
			self.Remarks = ko.observable(entity.Remarks);
			self.Remarks.subscribe(function (oldValue) {
				//todo
			}, self.Remarks, "beforeChange");
			self.Remarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Remarks);

			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineStatus);

			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);

			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);

			//金额
			self.Amount = ko.observable(entity.Amount);
			self.Amount.subscribe(function (oldValue) {
				//todo
			}, self.Amount, "beforeChange");
			self.Amount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Amount);

			//数量
			self.Count = ko.observable(entity.Count);
			self.Count.subscribe(function (oldValue) {
				//todo
			}, self.Count, "beforeChange");
			self.Count.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Count);

			//所属部门Id
			self.InvOrganizationCode = ko.observable(entity.InvOrganizationCode);
			self.InvOrganizationCode.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationCode, "beforeChange");
			self.InvOrganizationCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationCode);

			//所属部门名称
			self.InvOrganizationName = ko.observable(entity.InvOrganizationName);
			self.InvOrganizationName.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationName, "beforeChange");
			self.InvOrganizationName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationName);

			//分摊人Id
			self.EmployeeId = ko.observable(entity.EmployeeId);
			self.EmployeeId.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeId, "beforeChange");
			self.EmployeeId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeId);

			//分摊人名称
			self.EmployeeName = ko.observable(entity.EmployeeName);
			self.EmployeeName.subscribe(function (oldValue) {
				//todo
			}, self.EmployeeName, "beforeChange");
			self.EmployeeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.EmployeeName);

			//发生日期
			self.DocDate = ko.observable(entity.DocDate);
			self.DocDate.subscribe(function (oldValue) {
				//todo
			}, self.DocDate, "beforeChange");
			self.DocDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocDate);

			//UI状态
			self.UIStatus = ko.observable(entity.UIStatus);
			self.UIStatus.subscribe(function (oldValue) {
				//todo
			}, self.UIStatus, "beforeChange");
			self.UIStatus.subscribe(function (newValue) {
				if (newValue === "Original") {
					self.Status(false);
					myModel.Status(false);
				}
				else {
					self.Status(true);
					myModel.Status(true);
				}
			}, self.UIStatus);

			/***************************************************************************/

			/***************************************************************************/
		};

		//资产主数据
		myModel.FixedAssets = function (entity) {
			var self = this;		
			
			self.Status = ko.observable(false);
			
            //复选框
            self.Choosed = ko.observable(entity.Choosed);
            self.Choosed.subscribe(function (oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Choosed);

			
			//对象
			self.ObjectType = ko.observable(entity.ObjectType);
			self.ObjectType.subscribe(function (oldValue) {
				//todo
			}, self.ObjectType, "beforeChange");
			self.ObjectType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjectType);
			
			//可用
			self.Activated = ko.observable(entity.Activated);
			self.Activated.subscribe(function (oldValue) {
				//todo
			}, self.Activated, "beforeChange");
			self.Activated.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Activated);
			
			//创建人Id
			self.CreatorId = ko.observable(entity.CreatorId);
			self.CreatorId.subscribe(function (oldValue) {
				//todo
			}, self.CreatorId, "beforeChange");
			self.CreatorId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreatorId);
			
			//创建人名称
			self.Creator = ko.observable(entity.Creator);
			self.Creator.subscribe(function (oldValue) {
				//todo
			}, self.Creator, "beforeChange");
			self.Creator.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Creator);
			
			//创建时间
			self.CreateDate = ko.observable(entity.CreateDate);
			self.CreateDate.subscribe(function (oldValue) {
				//todo
			}, self.CreateDate, "beforeChange");
			self.CreateDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreateDate);
			
			//更新人Id
			self.UpdatorId = ko.observable(entity.UpdatorId);
			self.UpdatorId.subscribe(function (oldValue) {
				//todo
			}, self.UpdatorId, "beforeChange");
			self.UpdatorId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UpdatorId);
			
			//更新人名称
			self.Updator = ko.observable(entity.Updator);
			self.Updator.subscribe(function (oldValue) {
				//todo
			}, self.Updator, "beforeChange");
			self.Updator.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Updator);
			
			//更新时间
			self.UpdateDate = ko.observable(entity.UpdateDate);
			self.UpdateDate.subscribe(function (oldValue) {
				//todo
			}, self.UpdateDate, "beforeChange");
			self.UpdateDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UpdateDate);
			
			//数据版本
			self.Version = ko.observable(entity.Version);
			self.Version.subscribe(function (oldValue) {
				//todo
			}, self.Version, "beforeChange");
			self.Version.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Version);
			
			//付费的客户公司Id
			self.CompanyId = ko.observable(entity.CompanyId);
			self.CompanyId.subscribe(function (oldValue) {
				//todo
			}, self.CompanyId, "beforeChange");
			self.CompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CompanyId);
			
			//付费的客户公司
			self.CompanyName = ko.observable(entity.CompanyName);
			self.CompanyName.subscribe(function (oldValue) {
				//todo
			}, self.CompanyName, "beforeChange");
			self.CompanyName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CompanyName);
			
			//备注
			self.Remarks = ko.observable(entity.Remarks);
			self.Remarks.subscribe(function (oldValue) {
				//todo
			}, self.Remarks, "beforeChange");
			self.Remarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Remarks);

			//资产状态
			self.DocStatus = ko.observable(entity.DocStatus);
			self.DocStatus.subscribe(function (oldValue) {
				//todo
			}, self.DocStatus, "beforeChange");
			self.DocStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocStatus);
			
			//资产代码
			self.AssetCode = ko.observable(entity.AssetCode);
			self.AssetCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetCode, "beforeChange");
			self.AssetCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetCode);
			
			//资产名称
			self.AssetName = ko.observable(entity.AssetName);
			self.AssetName.subscribe(function (oldValue) {
				//todo
			}, self.AssetName, "beforeChange");
			self.AssetName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetName);
			
			//外文名称
			self.ForeignName = ko.observable(entity.ForeignName);
			self.ForeignName.subscribe(function (oldValue) {
				//todo
			}, self.ForeignName, "beforeChange");
			self.ForeignName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ForeignName);
			
			//资产类别
			self.AssetTypeCode = ko.observable(entity.AssetTypeCode);
			self.AssetTypeCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetTypeCode, "beforeChange");
			self.AssetTypeCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetTypeCode);
			
			//资产类别
			self.AssetTypeName = ko.observable(entity.AssetTypeName);
			self.AssetTypeName.subscribe(function (oldValue) {
				//todo
			}, self.AssetTypeName, "beforeChange");
			self.AssetTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetTypeName);
			
			//数量
			self.Qty = ko.observable(entity.Qty);
			self.Qty.subscribe(function (oldValue) {
				//todo
			}, self.Qty, "beforeChange");
			self.Qty.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Qty);
			
			//资本化日期
			self.CapData = ko.observable(entity.CapData);
			self.CapData.subscribe(function (oldValue) {
				//todo
			}, self.CapData, "beforeChange");
			self.CapData.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CapData);
			
			//原值
			self.APC = ko.observable(entity.APC);
			self.APC.subscribe(function (oldValue) {
				//todo
			}, self.APC, "beforeChange");
			self.APC.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.APC);
			
			//折旧
			self.OrDpAcc = ko.observable(entity.OrDpAcc);
			self.OrDpAcc.subscribe(function (oldValue) {
				//todo
			}, self.OrDpAcc, "beforeChange");
			self.OrDpAcc.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OrDpAcc);
			
			//残值
			self.SalvageVal = ko.observable(entity.SalvageVal);
			self.SalvageVal.subscribe(function (oldValue) {
				//todo
			}, self.SalvageVal, "beforeChange");
			self.SalvageVal.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SalvageVal);
			
			//折旧开始日期
			self.DprStartData = ko.observable(entity.DprStartData);
			self.DprStartData.subscribe(function (oldValue) {
				//todo
			}, self.DprStartData, "beforeChange");
			self.DprStartData.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DprStartData);
			
			//折旧结束日期
			self.DprEndData = ko.observable(entity.DprEndData);
			self.DprEndData.subscribe(function (oldValue) {
				//todo
			}, self.DprEndData, "beforeChange");
			self.DprEndData.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DprEndData);
			
			//使用年限
			self.UsefulLife = ko.observable(entity.UsefulLife);
			self.UsefulLife.subscribe(function (oldValue) {
				//todo
			}, self.UsefulLife, "beforeChange");
			self.UsefulLife.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UsefulLife);
			
			//剩余年限
			self.RemainLife = ko.observable(entity.RemainLife);
			self.RemainLife.subscribe(function (oldValue) {
				//todo
			}, self.RemainLife, "beforeChange");
			self.RemainLife.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.RemainLife);
			
			//存放位置
			self.Location = ko.observable(entity.Location);
			self.Location.subscribe(function (oldValue) {
				//todo
			}, self.Location, "beforeChange");
			self.Location.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Location);

			//记账公司Id
			self.InvCompanyId = ko.observable(entity.InvCompanyId);
			self.InvCompanyId.subscribe(function (oldValue) {
				//todo
			}, self.InvCompanyId, "beforeChange");
			self.InvCompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvCompanyId);

			//记账公司
			self.InvCompanyName = ko.observable(entity.InvCompanyName);
			self.InvCompanyName.subscribe(function (oldValue) {
				//todo
			}, self.InvCompanyName, "beforeChange");
			self.InvCompanyName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvCompanyName);
			
			//所属部门Id
			self.InvOrganizationCode = ko.observable(entity.InvOrganizationCode);
			self.InvOrganizationCode.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationCode, "beforeChange");
			self.InvOrganizationCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationCode);

			//所属部门名称
			self.InvOrganizationName = ko.observable(entity.InvOrganizationName);
			self.InvOrganizationName.subscribe(function (oldValue) {
				//todo
			}, self.InvOrganizationName, "beforeChange");
			self.InvOrganizationName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationName);

			//基础单据类型
			self.BaseType = ko.observable(entity.BaseType);
			self.BaseType.subscribe(function (oldValue) {
				//todo
			}, self.BaseType, "beforeChange");
			self.BaseType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseType);

			//基础单据
			self.BaseEntry = ko.observable(entity.BaseEntry);
			self.BaseEntry.subscribe(function (oldValue) {
				//todo
			}, self.BaseEntry, "beforeChange");
			self.BaseEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseEntry);

			//ref
			self.ref1 = ko.observable(entity.ref1);
			self.ref1.subscribe(function (oldValue) {
				//todo
			}, self.ref1, "beforeChange");
			self.ref1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref1);
			
			//ref
			self.ref2 = ko.observable(entity.ref2);
			self.ref2.subscribe(function (oldValue) {
				//todo
			}, self.ref2, "beforeChange");
			self.ref2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref2);
			
			//ref
			self.ref3 = ko.observable(entity.ref3);
			self.ref3.subscribe(function (oldValue) {
				//todo
			}, self.ref3, "beforeChange");
			self.ref3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref3);
			
			//ref
			self.ref4 = ko.observable(entity.ref4);
			self.ref4.subscribe(function (oldValue) {
				//todo
			}, self.ref4, "beforeChange");
			self.ref4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref4);
			
			//ref
			self.ref5 = ko.observable(entity.ref5);
			self.ref5.subscribe(function (oldValue) {
				//todo
			}, self.ref5, "beforeChange");
			self.ref5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ref5);

			//费用类型Code
			self.CostTypeCode = ko.observable(entity.CostTypeCode);
			self.CostTypeCode.subscribe(function (oldValue) {
				//todo
			}, self.CostTypeCode, "beforeChange");
			self.CostTypeCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CostTypeCode);

			//费用类型名称
			self.CostTypeName = ko.observable(entity.CostTypeName);
			self.CostTypeName.subscribe(function (oldValue) {
				//todo
			}, self.CostTypeName, "beforeChange");
			self.CostTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CostTypeName);

			//费用类型类型
			self.CostTypeType = ko.observable(entity.CostTypeType);
			self.CostTypeType.subscribe(function (oldValue) {
				//todo
			}, self.CostTypeType, "beforeChange");
			self.CostTypeType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CostTypeType);


			//UI状态
			self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function (oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function (newValue) {
                if (newValue === "Original") {
					self.Status(false);
                    myModel.Status(false);
                }
                else {
					self.Status(true);
                    myModel.Status(true);
                }
            }, self.UIStatus);

			/***************************************************************************/
			
			//资产图片存储 - 集合
			self.FixedAssetImageLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FixedAssetImageLines, myModel.FixedAssetImageLine));
			self.FixedAssetImageLines.subscribe(function (oldValue) {
				//todo
			}, self.FixedAssetImageLines, "beforeChange");
			self.FixedAssetImageLines.subscribe(function (newValue) {
                for (var i in newValue) {
                    var line = newValue[i];
                    if (line.Status() === true || line.UIStatus() !== "Original") {
                        if (self.UIStatus() !== undefined) {
                            if (self.UIStatus() === "Original") {
                                self.UIStatus("Modify");
                                self.Status(true);
                                myModel.Status(true);
                            }
                        }
                    }
                }
			}, self.FixedAssetImageLines);

			//折旧明细
			self.FixedAssetDepreclationLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FixedAssetDepreclationLines, myModel.FixedAssetDepreclationLine));
			self.FixedAssetDepreclationLines.subscribe(function (oldValue) {
				//todo
			}, self.FixedAssetDepreclationLines, "beforeChange");
			self.FixedAssetDepreclationLines.subscribe(function (newValue) {
				for (var i in newValue) {
					var line = newValue[i];
					if (line.Status() === true || line.UIStatus() !== "Original") {
						if (self.UIStatus() !== undefined) {
							if (self.UIStatus() === "Original") {
								self.UIStatus("Modify");
								self.Status(true);
								myModel.Status(true);
							}
						}
					}
				}
			}, self.FixedAssetDepreclationLines);

			//分摊明细
			self.FixedAssetDividingLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FixedAssetDividingLines, myModel.FixedAssetDividingLine));
			self.FixedAssetDividingLines.subscribe(function (oldValue) {
				//todo
			}, self.FixedAssetDividingLines, "beforeChange");
			self.FixedAssetDividingLines.subscribe(function (newValue) {
				for (var i in newValue) {
					var line = newValue[i];
					if (line.Status() === true || line.UIStatus() !== "Original") {
						if (self.UIStatus() !== undefined) {
							if (self.UIStatus() === "Original") {
								self.UIStatus("Modify");
								self.Status(true);
								myModel.Status(true);
							}
						}
					}
				}
			}, self.FixedAssetDividingLines);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});

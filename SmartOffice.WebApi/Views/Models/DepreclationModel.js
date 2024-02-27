/**************************************************************
    MagicBox自动生成
    "" - 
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
		

		//折旧运行明细
		myModel.Depreclation = function (entity) {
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

			
			//单据编号
			self.DocEntry = ko.observable(entity.DocEntry);
			self.DocEntry.subscribe(function (oldValue) {
				//todo
			}, self.DocEntry, "beforeChange");
			self.DocEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocEntry);

			//资产类别
			self.AssetTypeCode = ko.observable(entity.AssetTypeCode);
			self.AssetTypeCode.subscribe(function (oldValue) {
				//todo
			}, self.AssetTypeCode, "beforeChange");
			self.AssetTypeCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetTypeCode);


			//资产代码
			self.ItemCode = ko.observable(entity.ItemCode);
			self.ItemCode.subscribe(function (oldValue) {
				//todo
			}, self.ItemCode, "beforeChange");
			self.ItemCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AssetCode);
			
			//资产名称
			self.ItemName = ko.observable(entity.ItemName);
			self.ItemName.subscribe(function (oldValue) {
				//todo
			}, self.ItemName, "beforeChange");
			self.ItemName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ItemName);

			//资产对应费用类型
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

			//资产对应费用类型名称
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
			
			//折旧运行日期
			self.DepreclationDate = ko.observable(entity.DepreclationDate);
			self.DepreclationDate.subscribe(function (oldValue) {
				//todo
			}, self.DepreclationDate, "beforeChange");
			self.DepreclationDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DepreclationDate);
			
			//所属公司Id
			self.InvCompanyId = ko.observable(entity.InvCompanyId);
			self.InvCompanyId.subscribe(function (oldValue) {
				//todo
			}, self.InvCompanyId, "beforeChange");
			self.InvCompanyId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvOrganizationName);
			
			//折旧金额
			self.DepreciationAmount = ko.observable(entity.DepreciationAmount);
			self.DepreciationAmount.subscribe(function (oldValue) {
				//todo
			}, self.DepreciationAmount, "beforeChange");
			self.DepreciationAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DepreciationAmount);

			//折旧状态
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

    }
    return entityModel;
});

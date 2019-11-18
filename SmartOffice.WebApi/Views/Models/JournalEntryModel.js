/**************************************************************
    MagicBox自动生成
    "JournalEntry" - 报销财务费用确认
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
		

		//报销财务费用确认
		myModel.JournalEntry = function (entity) {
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

			
			//单据类型
			self.ObjType = ko.observable(entity.ObjType);
			self.ObjType.subscribe(function (oldValue) {
				//todo
			}, self.ObjType, "beforeChange");
			self.ObjType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjType);
			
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
			
			//报销类型
			self.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
			self.ReimbursementTypeCode.subscribe(function (oldValue) {
				//todo
			}, self.ReimbursementTypeCode, "beforeChange");
			self.ReimbursementTypeCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ReimbursementTypeCode);
			
			//报销类型名称
			self.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
			self.ReimbursementTypeName.subscribe(function (oldValue) {
				//todo
			}, self.ReimbursementTypeName, "beforeChange");
			self.ReimbursementTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ReimbursementTypeName);
			
			//发票类型
			self.VatCode = ko.observable(entity.VatCode);
			self.VatCode.subscribe(function (oldValue) {
				//todo
			}, self.VatCode, "beforeChange");
			self.VatCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VatCode);
			
			//发票类型名称
			self.VatName = ko.observable(entity.VatName);
			self.VatName.subscribe(function (oldValue) {
				//todo
			}, self.VatName, "beforeChange");
			self.VatName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VatName);
			
			//税率
			self.VatRate = ko.observable(entity.VatRate);
			self.VatRate.subscribe(function (oldValue) {
				//todo
			}, self.VatRate, "beforeChange");
			self.VatRate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VatRate);
			
			//金额
			self.Amount = ko.observable(entity.Amount);
			self.Amount.subscribe(function (oldValue) {
				//todo
			}, self.Amount, "beforeChange");
			self.Amount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Amount);
			
			//所属部门Id
			self.OrganizationCode = ko.observable(entity.OrganizationCode);
			self.OrganizationCode.subscribe(function (oldValue) {
				//todo
			}, self.OrganizationCode, "beforeChange");
			self.OrganizationCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OrganizationCode);
			
			//所属部门名称
			self.OrganizationName = ko.observable(entity.OrganizationName);
			self.OrganizationName.subscribe(function (oldValue) {
				//todo
			}, self.OrganizationName, "beforeChange");
			self.OrganizationName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OrganizationName);
			
			//记账类型（财务费用发生时）
			self.JEType = ko.observable(entity.JEType);
			self.JEType.subscribe(function (oldValue) {
				//todo
			}, self.JEType, "beforeChange");
			self.JEType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JEType);
			
			//所属部门名称
			self.JETypeName = ko.observable(entity.JETypeName);
			self.JETypeName.subscribe(function (oldValue) {
				//todo
			}, self.JETypeName, "beforeChange");
			self.JETypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JETypeName);
			
			//金额
			self.DividingAmount = ko.observable(entity.DividingAmount);
			self.DividingAmount.subscribe(function (oldValue) {
				//todo
			}, self.DividingAmount, "beforeChange");
			self.DividingAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DividingAmount);
					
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

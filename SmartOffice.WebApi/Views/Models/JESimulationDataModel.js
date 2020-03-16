/**************************************************************
    MagicBox自动生成
    "JESimulationData" - 报销财务费用确认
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
		myModel.JESimulationData = function (entity) {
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


			//付费的客户公司Id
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

			//所属公司Id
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

			//单据类型
			self.ObjType = ko.observable(entity.ObjType);
			self.ObjType.subscribe(function (oldValue) {
				//todo
			}, self.ObjType, "beforeChange");
			self.ObjType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ObjType);

			//单据号
			self.DocEntry = ko.observable(entity.DocEntry);
			self.DocEntry.subscribe(function (oldValue) {
				//todo
			}, self.DocEntry, "beforeChange");
			self.DocEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocEntry);

			//编码
			self.AcctCode = ko.observable(entity.AcctCode);
			self.AcctCode.subscribe(function (oldValue) {
				//todo
			}, self.AcctCode, "beforeChange");
			self.AcctCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctCode);

			//名称
			self.AcctName = ko.observable(entity.AcctName);
			self.AcctName.subscribe(function (oldValue) {
				//todo
			}, self.AcctName, "beforeChange");
			self.AcctName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctName);

			//金额
			self.Debit = ko.observable(entity.Debit);
			self.Debit.subscribe(function (oldValue) {
				//todo
			}, self.Debit, "beforeChange");
			self.Debit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Debit);

			//金额
			self.Credit = ko.observable(entity.Credit);
			self.Credit.subscribe(function (oldValue) {
				//todo
			}, self.Credit, "beforeChange");
			self.Credit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Credit);

			//现金流
			self.CashFlow = ko.observable(entity.CashFlow);
			self.CashFlow.subscribe(function (oldValue) {
				//todo
			}, self.CashFlow, "beforeChange");
			self.CashFlow.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CashFlow);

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

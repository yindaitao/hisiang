/**************************************************************
    MagicBox自动生成
    "FI_JournalEntry" - 财务凭证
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
		
		//财务凭证-行表
		myModel.FI_JournalEntry_Line = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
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
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//摘要
			self.Abstract = ko.observable(entity.Abstract);
			self.Abstract.subscribe(function (oldValue) {
				//todo
			}, self.Abstract, "beforeChange");
			self.Abstract.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Abstract);
			
			//科目代码
			self.ActCode = ko.observable(entity.ActCode);
			self.ActCode.subscribe(function (oldValue) {
				//todo
			}, self.ActCode, "beforeChange");
			self.ActCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActCode);
			
			//科目名称
			self.ActName = ko.observable(entity.ActName);
			self.ActName.subscribe(function (oldValue) {
				//todo
			}, self.ActName, "beforeChange");
			self.ActName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActName);

			//科目名称
			self.ActFullName = ko.observable(entity.ActFullName);

			//父级科目代码
			self.ActCode_Father = ko.observable(entity.ActCode_Father);
			//配置出来的科目 初始化的时候
			self.ActCode_Init = ko.observable(entity.ActCode);
			//是否允许录入辅助项
			self.IsPrj = ko.observable(entity.IsPrj);

			//是否往来科目
			self.IsCurrAcco = ko.observable(entity.IsCurrAcco);
			
			//借方金额
			self.Debit = ko.observable(entity.Debit);
			self.Debit.subscribe(function (oldValue) {
				//todo
			}, self.Debit, "beforeChange");
			self.Debit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Debit);
			
			//贷方金额
			self.Credit = ko.observable(entity.Credit);
			self.Credit.subscribe(function (oldValue) {
				//todo
			}, self.Credit, "beforeChange");
			self.Credit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Credit);
			
			//科目币种
			self.Currency = ko.observable(entity.Currency);
			self.Currency.subscribe(function (oldValue) {
				//todo
			}, self.Currency, "beforeChange");
			self.Currency.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Currency);
			
			//外币金额
			self.FcMoney = ko.observable(entity.FcMoney);
			self.FcMoney.subscribe(function (oldValue) {
				//todo
			}, self.FcMoney, "beforeChange");
			self.FcMoney.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FcMoney);
			
			//兑换汇率
			self.ExchRate = ko.observable(entity.ExchRate);
			self.ExchRate.subscribe(function (oldValue) {
				//todo
			}, self.ExchRate, "beforeChange");
			self.ExchRate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExchRate);
			
			//数量
			self.Quantity = ko.observable(entity.Quantity);
			self.Quantity.subscribe(function (oldValue) {
				//todo
			}, self.Quantity, "beforeChange");
			self.Quantity.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Quantity);
			
			//单价
			self.UnitPrice = ko.observable(entity.UnitPrice);
			self.UnitPrice.subscribe(function (oldValue) {
				//todo
			}, self.UnitPrice, "beforeChange");
			self.UnitPrice.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UnitPrice);
			
			//部门代码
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
			
			//客户
			self.Custom = ko.observable(entity.Custom);
			self.Custom.subscribe(function (oldValue) {
				//todo
			}, self.Custom, "beforeChange");
			self.Custom.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
            }, self.Custom);

            //客户名称
            self.CustomName = ko.observable(entity.CustomName);
            self.CustomName.subscribe(function (oldValue) {
                //todo
            }, self.CustomName, "beforeChange");
            self.CustomName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustomName);
			
			//供应商
			self.Vendor = ko.observable(entity.Vendor);
			self.Vendor.subscribe(function (oldValue) {
				//todo
			}, self.Vendor, "beforeChange");
			self.Vendor.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
            }, self.Vendor);

            //供应商名称
            self.VendorName = ko.observable(entity.VendorName);
            self.VendorName.subscribe(function (oldValue) {
                //todo
            }, self.VendorName, "beforeChange");
            self.VendorName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VendorName);
			
			//个人
			self.Indivi = ko.observable(entity.Indivi);
			self.Indivi.subscribe(function (oldValue) {
				//todo
			}, self.Indivi, "beforeChange");
			self.Indivi.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Indivi);
			
			//业务日期
			self.BillDate = ko.observable(entity.BillDate);
			self.BillDate.subscribe(function (oldValue) {
				//todo
			}, self.BillDate, "beforeChange");
			self.BillDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillDate);
			
			//票据号
			self.BillNum = ko.observable(entity.BillNum);
			self.BillNum.subscribe(function (oldValue) {
				//todo
			}, self.BillNum, "beforeChange");
			self.BillNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillNum);
			
			//结算方式
			self.SettType = ko.observable(entity.SettType);
			self.SettType.subscribe(function (oldValue) {
				//todo
			}, self.SettType, "beforeChange");
			self.SettType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SettType);

			//结算方式名称
			self.SettTypeName = ko.observable(entity.SettTypeName);
			self.SettTypeName.subscribe(function (oldValue) {
				//todo
			}, self.SettTypeName, "beforeChange");
			self.SettTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
            }, self.SettTypeName);

            //科目特征
            self.ActFeat = ko.observable(entity.ActFeat);
            self.ActFeat.subscribe(function (oldValue) {
                //todo
            }, self.ActFeat, "beforeChange");
            self.ActFeat.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ActFeat);
			
			//发票类型
			self.InvType = ko.observable(entity.InvType);
			self.InvType.subscribe(function (oldValue) {
				//todo
			}, self.InvType, "beforeChange");
			self.InvType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvType);
			
			//发票号码
			self.InvNum = ko.observable(entity.InvNum);
			self.InvNum.subscribe(function (oldValue) {
				//todo
			}, self.InvNum, "beforeChange");
			self.InvNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvNum);
			
			//发票备注
			self.InvDesc = ko.observable(entity.InvDesc);
			self.InvDesc.subscribe(function (oldValue) {
				//todo
			}, self.InvDesc, "beforeChange");
			self.InvDesc.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDesc);
			
			//发票分管部门
			self.InvDept = ko.observable(entity.InvDept);
			self.InvDept.subscribe(function (oldValue) {
				//todo
			}, self.InvDept, "beforeChange");
			self.InvDept.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDept);
			
			//发票业务员
			self.InvEmp = ko.observable(entity.InvEmp);
			self.InvEmp.subscribe(function (oldValue) {
				//todo
			}, self.InvEmp, "beforeChange");
			self.InvEmp.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvEmp);
			
			//信用期(天)
			self.CreditDays = ko.observable(entity.CreditDays);
			self.CreditDays.subscribe(function (oldValue) {
				//todo
			}, self.CreditDays, "beforeChange");
			self.CreditDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreditDays);
			
			//应收日期
			self.OughtDate = ko.observable(entity.OughtDate);
			self.OughtDate.subscribe(function (oldValue) {
				//todo
			}, self.OughtDate, "beforeChange");
			self.OughtDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OughtDate);
			
			//参考1
			self.LineRef1 = ko.observable(entity.LineRef1);
			self.LineRef1.subscribe(function (oldValue) {
				//todo
			}, self.LineRef1, "beforeChange");
			self.LineRef1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef1);
			
			//参考2
			self.LineRef2 = ko.observable(entity.LineRef2);
			self.LineRef2.subscribe(function (oldValue) {
				//todo
			}, self.LineRef2, "beforeChange");
			self.LineRef2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef2);
			
			//参考3
			self.LineRef3 = ko.observable(entity.LineRef3);
			self.LineRef3.subscribe(function (oldValue) {
				//todo
			}, self.LineRef3, "beforeChange");
			self.LineRef3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef3);
			
			//参考4
			self.LineRef4 = ko.observable(entity.LineRef4);
			self.LineRef4.subscribe(function (oldValue) {
				//todo
			}, self.LineRef4, "beforeChange");
			self.LineRef4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef4);
			
			//参考5
			self.LineRef5 = ko.observable(entity.LineRef5);
			self.LineRef5.subscribe(function (oldValue) {
				//todo
			}, self.LineRef5, "beforeChange");
			self.LineRef5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef5);
					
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
			
			//财务凭证-辅助项行 - 集合
			self.FI_JournalEntry_Prjs = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FI_JournalEntry_Prjs, myModel.FI_JournalEntry_Prj));
			self.FI_JournalEntry_Prjs.subscribe(function (oldValue) {
				//todo
			}, self.FI_JournalEntry_Prjs, "beforeChange");
			self.FI_JournalEntry_Prjs.subscribe(function (newValue) {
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
			}, self.FI_JournalEntry_Prjs);
			
			//客户辅助核算行 - 集合
			self.FI_JournalEntry_CuBills = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FI_JournalEntry_CuBills, myModel.FI_JournalEntry_CuBill));
			self.FI_JournalEntry_CuBills.subscribe(function (oldValue) {
				//todo
			}, self.FI_JournalEntry_CuBills, "beforeChange");
			self.FI_JournalEntry_CuBills.subscribe(function (newValue) {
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
			}, self.FI_JournalEntry_CuBills);
			
			//供应商辅助核算行 - 集合
			self.FI_JournalEntry_VeBills = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FI_JournalEntry_VeBills, myModel.FI_JournalEntry_VeBill));
			self.FI_JournalEntry_VeBills.subscribe(function (oldValue) {
				//todo
			}, self.FI_JournalEntry_VeBills, "beforeChange");
			self.FI_JournalEntry_VeBills.subscribe(function (newValue) {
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
			}, self.FI_JournalEntry_VeBills);
			
			/***************************************************************************/
		};
		
		//财务凭证-辅助项行
		myModel.FI_JournalEntry_Prj = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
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
			
			//凭证行标识
			self.JeLineId = ko.observable(entity.JeLineId);
			self.JeLineId.subscribe(function (oldValue) {
				//todo
			}, self.JeLineId, "beforeChange");
			self.JeLineId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeLineId);
			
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
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//源单据类型
			self.BaseType = ko.observable(entity.BaseType);
			self.BaseType.subscribe(function (oldValue) {
				//todo
			}, self.BaseType, "beforeChange");
			self.BaseType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseType);
			
			//凭证类型
			self.JeType = ko.observable(entity.JeType);
			self.JeType.subscribe(function (oldValue) {
				//todo
			}, self.JeType, "beforeChange");
			self.JeType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeType);
			
			//凭证类型名称
			self.JeTypeName = ko.observable(entity.JeTypeName);
			self.JeTypeName.subscribe(function (oldValue) {
				//todo
			}, self.JeTypeName, "beforeChange");
			self.JeTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeTypeName);
			
			//凭证编号
			self.JeNo = ko.observable(entity.JeNo);
			self.JeNo.subscribe(function (oldValue) {
				//todo
			}, self.JeNo, "beforeChange");
			self.JeNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeNo);
			
			//凭证日期
			self.JeDate = ko.observable(entity.JeDate);
			self.JeDate.subscribe(function (oldValue) {
				//todo
			}, self.JeDate, "beforeChange");
			self.JeDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeDate);
			
			//会计年度
			self.AcctYear = ko.observable(entity.AcctYear);
			self.AcctYear.subscribe(function (oldValue) {
				//todo
			}, self.AcctYear, "beforeChange");
			self.AcctYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctPeriod);
			
			//摘要
			self.Abstract = ko.observable(entity.Abstract);
			self.Abstract.subscribe(function (oldValue) {
				//todo
			}, self.Abstract, "beforeChange");
			self.Abstract.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Abstract);
			
			//科目代码
			self.ActCode = ko.observable(entity.ActCode);
			self.ActCode.subscribe(function (oldValue) {
				//todo
			}, self.ActCode, "beforeChange");
			self.ActCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActCode);
			
			//辅助项代码
			self.PrjCode = ko.observable(entity.PrjCode);
			self.PrjCode.subscribe(function (oldValue) {
				//todo
			}, self.PrjCode, "beforeChange");
			self.PrjCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrjCode);
			
			//辅助项名称
			self.PrjName = ko.observable(entity.PrjName);
			self.PrjName.subscribe(function (oldValue) {
				//todo
			}, self.PrjName, "beforeChange");
			self.PrjName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrjName);
			
			//辅助项类别
			self.PrjClass = ko.observable(entity.PrjClass);
			self.PrjClass.subscribe(function (oldValue) {
				//todo
			}, self.PrjClass, "beforeChange");
			self.PrjClass.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrjClass);
			
			//辅助项类别名称
			self.PrjClassName = ko.observable(entity.PrjClassName);
			self.PrjClassName.subscribe(function (oldValue) {
				//todo
			}, self.PrjClassName, "beforeChange");
			self.PrjClassName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrjClassName);
			
			//借方金额
			self.Debit = ko.observable(entity.Debit);
			self.Debit.subscribe(function (oldValue) {
				//todo
			}, self.Debit, "beforeChange");
			self.Debit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Debit);
			
			//贷方金额
			self.Credit = ko.observable(entity.Credit);
			self.Credit.subscribe(function (oldValue) {
				//todo
			}, self.Credit, "beforeChange");
			self.Credit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Credit);
			
			//科目币种
			self.Currency = ko.observable(entity.Currency);
			self.Currency.subscribe(function (oldValue) {
				//todo
			}, self.Currency, "beforeChange");
			self.Currency.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Currency);
			
			//外币金额
			self.FcMoney = ko.observable(entity.FcMoney);
			self.FcMoney.subscribe(function (oldValue) {
				//todo
			}, self.FcMoney, "beforeChange");
			self.FcMoney.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FcMoney);
			
			//兑换汇率
			self.ExchRate = ko.observable(entity.ExchRate);
			self.ExchRate.subscribe(function (oldValue) {
				//todo
			}, self.ExchRate, "beforeChange");
			self.ExchRate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExchRate);
			
			//数量
			self.Quantity = ko.observable(entity.Quantity);
			self.Quantity.subscribe(function (oldValue) {
				//todo
			}, self.Quantity, "beforeChange");
			self.Quantity.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Quantity);
			
			//单价
			self.UnitPrice = ko.observable(entity.UnitPrice);
			self.UnitPrice.subscribe(function (oldValue) {
				//todo
			}, self.UnitPrice, "beforeChange");
			self.UnitPrice.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.UnitPrice);
			
			//部门代码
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
			
			//客户
			self.Custom = ko.observable(entity.Custom);
			self.Custom.subscribe(function (oldValue) {
				//todo
			}, self.Custom, "beforeChange");
			self.Custom.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Custom);
			
			//供应商
			self.Vendor = ko.observable(entity.Vendor);
			self.Vendor.subscribe(function (oldValue) {
				//todo
			}, self.Vendor, "beforeChange");
			self.Vendor.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Vendor);
			
			//个人
			self.Indivi = ko.observable(entity.Indivi);
			self.Indivi.subscribe(function (oldValue) {
				//todo
			}, self.Indivi, "beforeChange");
			self.Indivi.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Indivi);
			
			//业务日期
			self.BillDate = ko.observable(entity.BillDate);
			self.BillDate.subscribe(function (oldValue) {
				//todo
			}, self.BillDate, "beforeChange");
			self.BillDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillDate);
			
			//票据号
			self.BillNum = ko.observable(entity.BillNum);
			self.BillNum.subscribe(function (oldValue) {
				//todo
			}, self.BillNum, "beforeChange");
			self.BillNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillNum);
			
			//结算方式
			self.SettType = ko.observable(entity.SettType);
			self.SettType.subscribe(function (oldValue) {
				//todo
			}, self.SettType, "beforeChange");
			self.SettType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SettType);
			
			//发票类型
			self.InvType = ko.observable(entity.InvType);
			self.InvType.subscribe(function (oldValue) {
				//todo
			}, self.InvType, "beforeChange");
			self.InvType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvType);
			
			//发票号码
			self.InvNum = ko.observable(entity.InvNum);
			self.InvNum.subscribe(function (oldValue) {
				//todo
			}, self.InvNum, "beforeChange");
			self.InvNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvNum);
			
			//发票备注
			self.InvDesc = ko.observable(entity.InvDesc);
			self.InvDesc.subscribe(function (oldValue) {
				//todo
			}, self.InvDesc, "beforeChange");
			self.InvDesc.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDesc);
			
			//发票分管部门
			self.InvDept = ko.observable(entity.InvDept);
			self.InvDept.subscribe(function (oldValue) {
				//todo
			}, self.InvDept, "beforeChange");
			self.InvDept.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDept);
			
			//发票业务员
			self.InvEmp = ko.observable(entity.InvEmp);
			self.InvEmp.subscribe(function (oldValue) {
				//todo
			}, self.InvEmp, "beforeChange");
			self.InvEmp.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvEmp);
			
			//信用期(天)
			self.CreditDays = ko.observable(entity.CreditDays);
			self.CreditDays.subscribe(function (oldValue) {
				//todo
			}, self.CreditDays, "beforeChange");
			self.CreditDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreditDays);
			
			//应收日期
			self.OughtDate = ko.observable(entity.OughtDate);
			self.OughtDate.subscribe(function (oldValue) {
				//todo
			}, self.OughtDate, "beforeChange");
			self.OughtDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OughtDate);
			
			//参考1
			self.LineRef1 = ko.observable(entity.LineRef1);
			self.LineRef1.subscribe(function (oldValue) {
				//todo
			}, self.LineRef1, "beforeChange");
			self.LineRef1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef1);
			
			//参考2
			self.LineRef2 = ko.observable(entity.LineRef2);
			self.LineRef2.subscribe(function (oldValue) {
				//todo
			}, self.LineRef2, "beforeChange");
			self.LineRef2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef2);
			
			//参考3
			self.LineRef3 = ko.observable(entity.LineRef3);
			self.LineRef3.subscribe(function (oldValue) {
				//todo
			}, self.LineRef3, "beforeChange");
			self.LineRef3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef3);
			
			//参考4
			self.LineRef4 = ko.observable(entity.LineRef4);
			self.LineRef4.subscribe(function (oldValue) {
				//todo
			}, self.LineRef4, "beforeChange");
			self.LineRef4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef4);
			
			//参考5
			self.LineRef5 = ko.observable(entity.LineRef5);
			self.LineRef5.subscribe(function (oldValue) {
				//todo
			}, self.LineRef5, "beforeChange");
			self.LineRef5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef5);
					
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
		
		//客户辅助核算行
		myModel.FI_JournalEntry_CuBill = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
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
			
			//凭证行标识
			self.JeLineId = ko.observable(entity.JeLineId);
			self.JeLineId.subscribe(function (oldValue) {
				//todo
			}, self.JeLineId, "beforeChange");
			self.JeLineId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeLineId);
			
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
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//源单据类型
			self.BaseType = ko.observable(entity.BaseType);
			self.BaseType.subscribe(function (oldValue) {
				//todo
			}, self.BaseType, "beforeChange");
			self.BaseType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseType);
			
			//凭证类型
			self.JeType = ko.observable(entity.JeType);
			self.JeType.subscribe(function (oldValue) {
				//todo
			}, self.JeType, "beforeChange");
			self.JeType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeType);
			
			//凭证类型名称
			self.JeTypeName = ko.observable(entity.JeTypeName);
			self.JeTypeName.subscribe(function (oldValue) {
				//todo
			}, self.JeTypeName, "beforeChange");
			self.JeTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeTypeName);
			
			//凭证编号
			self.JeNo = ko.observable(entity.JeNo);
			self.JeNo.subscribe(function (oldValue) {
				//todo
			}, self.JeNo, "beforeChange");
			self.JeNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeNo);
			
			//凭证日期
			self.JeDate = ko.observable(entity.JeDate);
			self.JeDate.subscribe(function (oldValue) {
				//todo
			}, self.JeDate, "beforeChange");
			self.JeDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeDate);
			
			//会计年度
			self.AcctYear = ko.observable(entity.AcctYear);
			self.AcctYear.subscribe(function (oldValue) {
				//todo
			}, self.AcctYear, "beforeChange");
			self.AcctYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctPeriod);
			
			//摘要
			self.Abstract = ko.observable(entity.Abstract);
			self.Abstract.subscribe(function (oldValue) {
				//todo
			}, self.Abstract, "beforeChange");
			self.Abstract.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Abstract);
			
			//科目代码
			self.ActCode = ko.observable(entity.ActCode);
			self.ActCode.subscribe(function (oldValue) {
				//todo
			}, self.ActCode, "beforeChange");
			self.ActCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActCode);
			
			//借方金额
			self.Debit = ko.observable(entity.Debit);
			self.Debit.subscribe(function (oldValue) {
				//todo
			}, self.Debit, "beforeChange");
			self.Debit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Debit);
			
			//贷方金额
			self.Credit = ko.observable(entity.Credit);
			self.Credit.subscribe(function (oldValue) {
				//todo
			}, self.Credit, "beforeChange");
			self.Credit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Credit);
			
			//科目币种
			self.Currency = ko.observable(entity.Currency);
			self.Currency.subscribe(function (oldValue) {
				//todo
			}, self.Currency, "beforeChange");
			self.Currency.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Currency);
			
			//外币金额
			self.FcMoney = ko.observable(entity.FcMoney);
			self.FcMoney.subscribe(function (oldValue) {
				//todo
			}, self.FcMoney, "beforeChange");
			self.FcMoney.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FcMoney);
			
			//兑换汇率
			self.ExchRate = ko.observable(entity.ExchRate);
			self.ExchRate.subscribe(function (oldValue) {
				//todo
			}, self.ExchRate, "beforeChange");
			self.ExchRate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExchRate);
			
			//部门代码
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
			
			//客户
			self.Custom = ko.observable(entity.Custom);
			self.Custom.subscribe(function (oldValue) {
				//todo
			}, self.Custom, "beforeChange");
			self.Custom.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Custom);
			
			//业务日期
			self.BillDate = ko.observable(entity.BillDate);
			self.BillDate.subscribe(function (oldValue) {
				//todo
			}, self.BillDate, "beforeChange");
			self.BillDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillDate);
			
			//票据号
			self.BillNum = ko.observable(entity.BillNum);
			self.BillNum.subscribe(function (oldValue) {
				//todo
			}, self.BillNum, "beforeChange");
			self.BillNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillNum);
			
			//结算方式
			self.SettType = ko.observable(entity.SettType);
			self.SettType.subscribe(function (oldValue) {
				//todo
			}, self.SettType, "beforeChange");
			self.SettType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SettType);
			
			//发票类型
			self.InvType = ko.observable(entity.InvType);
			self.InvType.subscribe(function (oldValue) {
				//todo
			}, self.InvType, "beforeChange");
			self.InvType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvType);
			
			//发票号码
			self.InvNum = ko.observable(entity.InvNum);
			self.InvNum.subscribe(function (oldValue) {
				//todo
			}, self.InvNum, "beforeChange");
			self.InvNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvNum);
			
			//发票备注
			self.InvDesc = ko.observable(entity.InvDesc);
			self.InvDesc.subscribe(function (oldValue) {
				//todo
			}, self.InvDesc, "beforeChange");
			self.InvDesc.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDesc);
			
			//发票分管部门
			self.InvDept = ko.observable(entity.InvDept);
			self.InvDept.subscribe(function (oldValue) {
				//todo
			}, self.InvDept, "beforeChange");
			self.InvDept.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDept);
			
			//发票业务员
			self.InvEmp = ko.observable(entity.InvEmp);
			self.InvEmp.subscribe(function (oldValue) {
				//todo
			}, self.InvEmp, "beforeChange");
			self.InvEmp.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvEmp);
			
			//信用期(天)
			self.CreditDays = ko.observable(entity.CreditDays);
			self.CreditDays.subscribe(function (oldValue) {
				//todo
			}, self.CreditDays, "beforeChange");
			self.CreditDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreditDays);
			
			//应收日期
			self.OughtDate = ko.observable(entity.OughtDate);
			self.OughtDate.subscribe(function (oldValue) {
				//todo
			}, self.OughtDate, "beforeChange");
			self.OughtDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OughtDate);
			
			//发票金额
			self.InvAmount = ko.observable(entity.InvAmount);
			self.InvAmount.subscribe(function (oldValue) {
				//todo
			}, self.InvAmount, "beforeChange");
			self.InvAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvAmount);
			
			//发票已核销金额
			self.InvRecAmt = ko.observable(entity.InvRecAmt);
			self.InvRecAmt.subscribe(function (oldValue) {
				//todo
			}, self.InvRecAmt, "beforeChange");
			self.InvRecAmt.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvRecAmt);
			
			//参考1
			self.LineRef1 = ko.observable(entity.LineRef1);
			self.LineRef1.subscribe(function (oldValue) {
				//todo
			}, self.LineRef1, "beforeChange");
			self.LineRef1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef1);
			
			//参考2
			self.LineRef2 = ko.observable(entity.LineRef2);
			self.LineRef2.subscribe(function (oldValue) {
				//todo
			}, self.LineRef2, "beforeChange");
			self.LineRef2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef2);
			
			//参考3
			self.LineRef3 = ko.observable(entity.LineRef3);
			self.LineRef3.subscribe(function (oldValue) {
				//todo
			}, self.LineRef3, "beforeChange");
			self.LineRef3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef3);
			
			//参考4
			self.LineRef4 = ko.observable(entity.LineRef4);
			self.LineRef4.subscribe(function (oldValue) {
				//todo
			}, self.LineRef4, "beforeChange");
			self.LineRef4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef4);
			
			//参考5
			self.LineRef5 = ko.observable(entity.LineRef5);
			self.LineRef5.subscribe(function (oldValue) {
				//todo
			}, self.LineRef5, "beforeChange");
			self.LineRef5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef5);
					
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
		
		//供应商辅助核算行
		myModel.FI_JournalEntry_VeBill = function (entity) {
			var self = this;
			
			self.Status = ko.observable(false);

			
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
			
			//凭证行标识
			self.JeLineId = ko.observable(entity.JeLineId);
			self.JeLineId.subscribe(function (oldValue) {
				//todo
			}, self.JeLineId, "beforeChange");
			self.JeLineId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeLineId);
			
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
			
			//行状态
			self.LineStatus = ko.observable(entity.LineStatus);
			self.LineStatus.subscribe(function (oldValue) {
				//todo
			}, self.LineStatus, "beforeChange");
			self.LineStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//源单据类型
			self.BaseType = ko.observable(entity.BaseType);
			self.BaseType.subscribe(function (oldValue) {
				//todo
			}, self.BaseType, "beforeChange");
			self.BaseType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseType);
			
			//凭证类型
			self.JeType = ko.observable(entity.JeType);
			self.JeType.subscribe(function (oldValue) {
				//todo
			}, self.JeType, "beforeChange");
			self.JeType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeType);
			
			//凭证类型名称
			self.JeTypeName = ko.observable(entity.JeTypeName);
			self.JeTypeName.subscribe(function (oldValue) {
				//todo
			}, self.JeTypeName, "beforeChange");
			self.JeTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeTypeName);
			
			//凭证编号
			self.JeNo = ko.observable(entity.JeNo);
			self.JeNo.subscribe(function (oldValue) {
				//todo
			}, self.JeNo, "beforeChange");
			self.JeNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeNo);
			
			//凭证日期
			self.JeDate = ko.observable(entity.JeDate);
			self.JeDate.subscribe(function (oldValue) {
				//todo
			}, self.JeDate, "beforeChange");
			self.JeDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeDate);
			
			//会计年度
			self.AcctYear = ko.observable(entity.AcctYear);
			self.AcctYear.subscribe(function (oldValue) {
				//todo
			}, self.AcctYear, "beforeChange");
			self.AcctYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctPeriod);
			
			//摘要
			self.Abstract = ko.observable(entity.Abstract);
			self.Abstract.subscribe(function (oldValue) {
				//todo
			}, self.Abstract, "beforeChange");
			self.Abstract.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Abstract);
			
			//科目代码
			self.ActCode = ko.observable(entity.ActCode);
			self.ActCode.subscribe(function (oldValue) {
				//todo
			}, self.ActCode, "beforeChange");
			self.ActCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ActCode);
			
			//借方金额
			self.Debit = ko.observable(entity.Debit);
			self.Debit.subscribe(function (oldValue) {
				//todo
			}, self.Debit, "beforeChange");
			self.Debit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Debit);
			
			//贷方金额
			self.Credit = ko.observable(entity.Credit);
			self.Credit.subscribe(function (oldValue) {
				//todo
			}, self.Credit, "beforeChange");
			self.Credit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Credit);
			
			//科目币种
			self.Currency = ko.observable(entity.Currency);
			self.Currency.subscribe(function (oldValue) {
				//todo
			}, self.Currency, "beforeChange");
			self.Currency.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Currency);
			
			//外币金额
			self.FcMoney = ko.observable(entity.FcMoney);
			self.FcMoney.subscribe(function (oldValue) {
				//todo
			}, self.FcMoney, "beforeChange");
			self.FcMoney.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FcMoney);
			
			//兑换汇率
			self.ExchRate = ko.observable(entity.ExchRate);
			self.ExchRate.subscribe(function (oldValue) {
				//todo
			}, self.ExchRate, "beforeChange");
			self.ExchRate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExchRate);
			
			//部门代码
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
			
			//供应商
			self.Vendor = ko.observable(entity.Vendor);
			self.Vendor.subscribe(function (oldValue) {
				//todo
			}, self.Vendor, "beforeChange");
			self.Vendor.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Vendor);
			
			//业务日期
			self.BillDate = ko.observable(entity.BillDate);
			self.BillDate.subscribe(function (oldValue) {
				//todo
			}, self.BillDate, "beforeChange");
			self.BillDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillDate);
			
			//票据号
			self.BillNum = ko.observable(entity.BillNum);
			self.BillNum.subscribe(function (oldValue) {
				//todo
			}, self.BillNum, "beforeChange");
			self.BillNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BillNum);
			
			//结算方式
			self.SettType = ko.observable(entity.SettType);
			self.SettType.subscribe(function (oldValue) {
				//todo
			}, self.SettType, "beforeChange");
			self.SettType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.SettType);
			
			//发票类型
			self.InvType = ko.observable(entity.InvType);
			self.InvType.subscribe(function (oldValue) {
				//todo
			}, self.InvType, "beforeChange");
			self.InvType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvType);
			
			//发票号码
			self.InvNum = ko.observable(entity.InvNum);
			self.InvNum.subscribe(function (oldValue) {
				//todo
			}, self.InvNum, "beforeChange");
			self.InvNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvNum);
			
			//发票备注
			self.InvDesc = ko.observable(entity.InvDesc);
			self.InvDesc.subscribe(function (oldValue) {
				//todo
			}, self.InvDesc, "beforeChange");
			self.InvDesc.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDesc);
			
			//发票分管部门
			self.InvDept = ko.observable(entity.InvDept);
			self.InvDept.subscribe(function (oldValue) {
				//todo
			}, self.InvDept, "beforeChange");
			self.InvDept.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvDept);
			
			//发票业务员
			self.InvEmp = ko.observable(entity.InvEmp);
			self.InvEmp.subscribe(function (oldValue) {
				//todo
			}, self.InvEmp, "beforeChange");
			self.InvEmp.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvEmp);
			
			//信用期(天)
			self.CreditDays = ko.observable(entity.CreditDays);
			self.CreditDays.subscribe(function (oldValue) {
				//todo
			}, self.CreditDays, "beforeChange");
			self.CreditDays.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CreditDays);
			
			//应收日期
			self.OughtDate = ko.observable(entity.OughtDate);
			self.OughtDate.subscribe(function (oldValue) {
				//todo
			}, self.OughtDate, "beforeChange");
			self.OughtDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.OughtDate);
			
			//发票金额
			self.InvAmount = ko.observable(entity.InvAmount);
			self.InvAmount.subscribe(function (oldValue) {
				//todo
			}, self.InvAmount, "beforeChange");
			self.InvAmount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvAmount);
			
			//发票已核销金额
			self.InvRecAmt = ko.observable(entity.InvRecAmt);
			self.InvRecAmt.subscribe(function (oldValue) {
				//todo
			}, self.InvRecAmt, "beforeChange");
			self.InvRecAmt.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvRecAmt);
			
			//参考1
			self.LineRef1 = ko.observable(entity.LineRef1);
			self.LineRef1.subscribe(function (oldValue) {
				//todo
			}, self.LineRef1, "beforeChange");
			self.LineRef1.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef1);
			
			//参考2
			self.LineRef2 = ko.observable(entity.LineRef2);
			self.LineRef2.subscribe(function (oldValue) {
				//todo
			}, self.LineRef2, "beforeChange");
			self.LineRef2.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef2);
			
			//参考3
			self.LineRef3 = ko.observable(entity.LineRef3);
			self.LineRef3.subscribe(function (oldValue) {
				//todo
			}, self.LineRef3, "beforeChange");
			self.LineRef3.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef3);
			
			//参考4
			self.LineRef4 = ko.observable(entity.LineRef4);
			self.LineRef4.subscribe(function (oldValue) {
				//todo
			}, self.LineRef4, "beforeChange");
			self.LineRef4.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef4);
			
			//参考5
			self.LineRef5 = ko.observable(entity.LineRef5);
			self.LineRef5.subscribe(function (oldValue) {
				//todo
			}, self.LineRef5, "beforeChange");
			self.LineRef5.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.LineRef5);
					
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
		

		//财务凭证
		myModel.FI_JournalEntry = function (entity) {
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
			
			//单据编码
			self.DocNum = ko.observable(entity.DocNum);
			self.DocNum.subscribe(function (oldValue) {
				//todo
			}, self.DocNum, "beforeChange");
			self.DocNum.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocNum);
			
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
			
			//取消
			self.Canceled = ko.observable(entity.Canceled);
			self.Canceled.subscribe(function (oldValue) {
				//todo
			}, self.Canceled, "beforeChange");
			self.Canceled.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Canceled);
			
			//关闭
			self.Closed = ko.observable(entity.Closed);
			self.Closed.subscribe(function (oldValue) {
				//todo
			}, self.Closed, "beforeChange");
			self.Closed.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Closed);
			
			//单据状态
			self.DocStatus = ko.observable(entity.DocStatus);
			self.DocStatus.subscribe(function (oldValue) {
				//todo
			}, self.DocStatus, "beforeChange");
			self.DocStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocStatus);
			
			//审批
			self.Approve = ko.observable(entity.Approve);
			self.Approve.subscribe(function (oldValue) {
				//todo
			}, self.Approve, "beforeChange");
			self.Approve.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Approve);
			
			//审批状态
			self.ApproveStatus = ko.observable(entity.ApproveStatus);
			self.ApproveStatus.subscribe(function (oldValue) {
				//todo
			}, self.ApproveStatus, "beforeChange");
			self.ApproveStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveStatus);
			
			//审批意见
			self.ApproveComments = ko.observable(entity.ApproveComments);
			self.ApproveComments.subscribe(function (oldValue) {
				//todo
			}, self.ApproveComments, "beforeChange");
			self.ApproveComments.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveComments);
			
			//审批流水号
			self.ApproveNoteEntry = ko.observable(entity.ApproveNoteEntry);
			self.ApproveNoteEntry.subscribe(function (oldValue) {
				//todo
			}, self.ApproveNoteEntry, "beforeChange");
			self.ApproveNoteEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproveNoteEntry);
			
			//审批次数
			self.ApprovalCount = ko.observable(entity.ApprovalCount);
			self.ApprovalCount.subscribe(function (oldValue) {
				//todo
			}, self.ApprovalCount, "beforeChange");
			self.ApprovalCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApprovalCount);
			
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
			
			//数据源
			self.DataSource = ko.observable(entity.DataSource);
			self.DataSource.subscribe(function (oldValue) {
				//todo
			}, self.DataSource, "beforeChange");
			self.DataSource.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DataSource);
			
			//源单据编码
			self.BaseEntry = ko.observable(entity.BaseEntry);
			self.BaseEntry.subscribe(function (oldValue) {
				//todo
			}, self.BaseEntry, "beforeChange");
			self.BaseEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseEntry);
			
			//源单据类型
			self.BaseType = ko.observable(entity.BaseType);
			self.BaseType.subscribe(function (oldValue) {
				//todo
			}, self.BaseType, "beforeChange");
			self.BaseType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BaseType);
			
			//凭证类型
			self.JeType = ko.observable(entity.JeType);
			self.JeType.subscribe(function (oldValue) {
				//todo
			}, self.JeType, "beforeChange");
			self.JeType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeType);
			
			//凭证类型名称
			self.JeTypeName = ko.observable(entity.JeTypeName);
			self.JeTypeName.subscribe(function (oldValue) {
				//todo
			}, self.JeTypeName, "beforeChange");
			self.JeTypeName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeTypeName);
			
			//凭证编号
			self.JeNo = ko.observable(entity.JeNo);
			self.JeNo.subscribe(function (oldValue) {
				//todo
			}, self.JeNo, "beforeChange");
			self.JeNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeNo);
			
			//凭证日期
			self.JeDate = ko.observable(entity.JeDate);
			self.JeDate.subscribe(function (oldValue) {
				//todo
			}, self.JeDate, "beforeChange");
			self.JeDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeDate);

			//凭证日期 显示年月日
			//self.JeDateView = ko.observable(new Date(entity.JeDate).format("yyyy-MM-dd"));

			//会计年度
			self.AcctYear = ko.observable(entity.AcctYear);
			self.AcctYear.subscribe(function (oldValue) {
				//todo
			}, self.AcctYear, "beforeChange");
			self.AcctYear.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AcctPeriod);
			
			//附件数
			self.JeBills = ko.observable(entity.JeBills);
			self.JeBills.subscribe(function (oldValue) {
				//todo
			}, self.JeBills, "beforeChange");
			self.JeBills.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeBills);
			
			//凭证扩展分类
			self.JeExtType = ko.observable(entity.JeExtType);
			self.JeExtType.subscribe(function (oldValue) {
				//todo
			}, self.JeExtType, "beforeChange");
			self.JeExtType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeExtType);
			
			//凭证冲销类型
			self.JeRecType = ko.observable(entity.JeRecType);
			self.JeRecType.subscribe(function (oldValue) {
				//todo
			}, self.JeRecType, "beforeChange");
			self.JeRecType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JeRecType);
			
			//打印次数
			self.PrintedCount = ko.observable(entity.PrintedCount);
			self.PrintedCount.subscribe(function (oldValue) {
				//todo
			}, self.PrintedCount, "beforeChange");
			self.PrintedCount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PrintedCount);
			
			//审批人ID
			self.Approver = ko.observable(entity.Approver);
			self.Approver.subscribe(function (oldValue) {
				//todo
			}, self.Approver, "beforeChange");
			self.Approver.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Approver);
			
			//当前审批人
			self.ApproverName = ko.observable(entity.ApproverName);
			self.ApproverName.subscribe(function (oldValue) {
				//todo
			}, self.ApproverName, "beforeChange");
			self.ApproverName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ApproverName);
			
			//记账人
			self.Tallyer = ko.observable(entity.Tallyer);
			self.Tallyer.subscribe(function (oldValue) {
				//todo
			}, self.Tallyer, "beforeChange");
			self.Tallyer.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Tallyer);
			
			//记账人名称
			self.TallyerName = ko.observable(entity.TallyerName);
			self.TallyerName.subscribe(function (oldValue) {
				//todo
			}, self.TallyerName, "beforeChange");
			self.TallyerName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TallyerName);
			
			//记账标识
			self.Posted = ko.observable(entity.Posted);
			self.Posted.subscribe(function (oldValue) {
				//todo
			}, self.Posted, "beforeChange");
			self.Posted.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Posted);
			
			//摘要
			self.Abstract = ko.observable(entity.Abstract);
			self.Abstract.subscribe(function (oldValue) {
				//todo
			}, self.Abstract, "beforeChange");
			self.Abstract.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Abstract);

			//财务类型号
			self.FinModelEntry = ko.observable(entity.FinModelEntry);
			self.FinModelEntry.subscribe(function (oldValue) {
				//todo
			}, self.FinModelEntry, "beforeChange");
			self.FinModelEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original") {
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FinModelEntry);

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
			
			//财务凭证-行表 - 集合
			self.FI_JournalEntry_Lines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FI_JournalEntry_Lines, myModel.FI_JournalEntry_Line));
			self.FI_JournalEntry_Lines.subscribe(function (oldValue) {
				//todo
			}, self.FI_JournalEntry_Lines, "beforeChange");
			self.FI_JournalEntry_Lines.subscribe(function (newValue) {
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
			}, self.FI_JournalEntry_Lines);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});

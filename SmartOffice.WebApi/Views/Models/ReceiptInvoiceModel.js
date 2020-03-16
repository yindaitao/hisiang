/**************************************************************
    MagicBox自动生成
    "ReceiptInvoice" - 发票明细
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
		
		//发票明细
		myModel.ReceiptInvoiceLine = function (entity) {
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
			
			//单据张数
			self.Count = ko.observable(entity.Count);
			self.Count.subscribe(function (oldValue) {
				//todo
			}, self.Count, "beforeChange");
			self.Count.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Count);
			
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
			
			//不含税金额
			self.AmountBeforeVat = ko.observable(entity.AmountBeforeVat);
			self.AmountBeforeVat.subscribe(function (oldValue) {
				//todo
			}, self.AmountBeforeVat, "beforeChange");
			self.AmountBeforeVat.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AmountBeforeVat);
			
			//税额
			self.AmountVat = ko.observable(entity.AmountVat);
			self.AmountVat.subscribe(function (oldValue) {
				//todo
			}, self.AmountVat, "beforeChange");
			self.AmountVat.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AmountVat);
			
			//开票日期
			self.InvoiceDate = ko.observable(entity.InvoiceDate);
			self.InvoiceDate.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceDate, "beforeChange");
			self.InvoiceDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceDate);
			
			//发票代码
			self.InvoiceCode = ko.observable(entity.InvoiceCode);
			self.InvoiceCode.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceCode, "beforeChange");
			self.InvoiceCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceCode);
			
			//发票号码
			self.InvoiceNo = ko.observable(entity.InvoiceNo);
			self.InvoiceNo.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceNo, "beforeChange");
			self.InvoiceNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceNo);
			
			//图片名称
			self.ImgName = ko.observable(entity.ImgName);
			self.ImgName.subscribe(function (oldValue) {
				//todo
			}, self.ImgName, "beforeChange");
			self.ImgName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ImgName);
			
			//图片路径
			self.Imgs = ko.observable(entity.Imgs);
			self.Imgs.subscribe(function (oldValue) {
				//todo
			}, self.Imgs, "beforeChange");
			self.Imgs.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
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
		
		//收款开票行 - 来源单据
		myModel.ReceiptInvoiceSource = function (entity) {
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
			
			//源单据类型-合同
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
			
			//源单据编码-合同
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
		
		//收款开票行 - 发票项目
		myModel.ReceiptInvoiceInvoiceItem = function (entity) {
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
			
			//发票项目名称
			self.InvoiceItemName = ko.observable(entity.InvoiceItemName);
			self.InvoiceItemName.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceItemName, "beforeChange");
			self.InvoiceItemName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceItemName);
			
			//规格型号
			self.Standard = ko.observable(entity.Standard);
			self.Standard.subscribe(function (oldValue) {
				//todo
			}, self.Standard, "beforeChange");
			self.Standard.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Standard);
			
			//单位
			self.MeasuringUnit = ko.observable(entity.MeasuringUnit);
			self.MeasuringUnit.subscribe(function (oldValue) {
				//todo
			}, self.MeasuringUnit, "beforeChange");
			self.MeasuringUnit.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.MeasuringUnit);
			
			//数量
			self.Num = ko.observable(entity.Num);
			self.Num.subscribe(function (oldValue) {
				//todo
			}, self.Num, "beforeChange");
			self.Num.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Num);
					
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
		

		//收款开票
		myModel.ReceiptInvoice = function (entity) {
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
			
			//标记审批中
			self._IsApproving = ko.observable(entity._IsApproving);
			self._IsApproving.subscribe(function (oldValue) {
				//todo
			}, self._IsApproving, "beforeChange");
			self._IsApproving.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self._IsApproving);
			
			//最终状态
			self.FinalState = ko.observable(entity.FinalState);
			self.FinalState.subscribe(function (oldValue) {
				//todo
			}, self.FinalState, "beforeChange");
			self.FinalState.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.FinalState);
			
			//申请日期
			self.DocDate = ko.observable(entity.DocDate);
			self.DocDate.subscribe(function (oldValue) {
				//todo
			}, self.DocDate, "beforeChange");
			self.DocDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.DocDate);
			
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
			
			//开票状态
			self.InvoiceStatus = ko.observable(entity.InvoiceStatus);
			self.InvoiceStatus.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceStatus, "beforeChange");
			self.InvoiceStatus.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceStatus);
			
			//开票类型
			self.isFirstMoney = ko.observable(entity.isFirstMoney);
			self.isFirstMoney.subscribe(function (oldValue) {
				//todo
			}, self.isFirstMoney, "beforeChange");
			self.isFirstMoney.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.isFirstMoney);
			
			//客户编码
			self.BPCode = ko.observable(entity.BPCode);
			self.BPCode.subscribe(function (oldValue) {
				//todo
			}, self.BPCode, "beforeChange");
			self.BPCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BPCode);
			
			//客户编码名称
			self.BPName = ko.observable(entity.BPName);
			self.BPName.subscribe(function (oldValue) {
				//todo
			}, self.BPName, "beforeChange");
			self.BPName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BPName);
			
			//总计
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

            //未清金额
            self.OpenAmount = ko.observable(entity.OpenAmount);
            self.OpenAmount.subscribe(function (oldValue) {
                //todo
            }, self.OpenAmount, "beforeChange");
            self.OpenAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OpenAmount);
			
			//开票公司
			self.BranchId = ko.observable(entity.BranchId);
			self.BranchId.subscribe(function (oldValue) {
				//todo
			}, self.BranchId, "beforeChange");
			self.BranchId.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BranchId);
			
			//开票公司名称
			self.BranchName = ko.observable(entity.BranchName);
			self.BranchName.subscribe(function (oldValue) {
				//todo
			}, self.BranchName, "beforeChange");
			self.BranchName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BranchName);
			
			//发票类型
			self.InvoiceType = ko.observable(entity.InvoiceType);
			self.InvoiceType.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceType, "beforeChange");
			self.InvoiceType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceType);
			
			//发票抬头
			self.InvoiceTitle = ko.observable(entity.InvoiceTitle);
			self.InvoiceTitle.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceTitle, "beforeChange");
			self.InvoiceTitle.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceTitle);
			
			//纳税人识别号
			self.TaxNo = ko.observable(entity.TaxNo);
			self.TaxNo.subscribe(function (oldValue) {
				//todo
			}, self.TaxNo, "beforeChange");
			self.TaxNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.TaxNo);
			
			//注册地址
			self.AddressTel = ko.observable(entity.AddressTel);
			self.AddressTel.subscribe(function (oldValue) {
				//todo
			}, self.AddressTel, "beforeChange");
			self.AddressTel.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.AddressTel);
			
			//开户行
			self.Bank = ko.observable(entity.Bank);
			self.Bank.subscribe(function (oldValue) {
				//todo
			}, self.Bank, "beforeChange");
			self.Bank.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Bank);
			
			//账号
			self.CardNo = ko.observable(entity.CardNo);
			self.CardNo.subscribe(function (oldValue) {
				//todo
			}, self.CardNo, "beforeChange");
			self.CardNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CardNo);
			
			//发票备注
			self.InvoiceRemarks = ko.observable(entity.InvoiceRemarks);
			self.InvoiceRemarks.subscribe(function (oldValue) {
				//todo
			}, self.InvoiceRemarks, "beforeChange");
			self.InvoiceRemarks.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.InvoiceRemarks);
			
			//快递单号
			self.ExpressNo = ko.observable(entity.ExpressNo);
			self.ExpressNo.subscribe(function (oldValue) {
				//todo
			}, self.ExpressNo, "beforeChange");
			self.ExpressNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExpressNo);
			
			//快递地址
			self.ExpressAddress = ko.observable(entity.ExpressAddress);
			self.ExpressAddress.subscribe(function (oldValue) {
				//todo
			}, self.ExpressAddress, "beforeChange");
			self.ExpressAddress.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExpressAddress);
			
			//联系人
			self.ExpressContact = ko.observable(entity.ExpressContact);
			self.ExpressContact.subscribe(function (oldValue) {
				//todo
			}, self.ExpressContact, "beforeChange");
			self.ExpressContact.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExpressContact);
			
			//电话
			self.ExpressTel = ko.observable(entity.ExpressTel);
			self.ExpressTel.subscribe(function (oldValue) {
				//todo
			}, self.ExpressTel, "beforeChange");
			self.ExpressTel.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.ExpressTel);
			
			//基础单据类型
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
			
			//基础单据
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
			
			//支付方式
			self.PaymentType = ko.observable(entity.PaymentType);
			self.PaymentType.subscribe(function (oldValue) {
				//todo
			}, self.PaymentType, "beforeChange");
			self.PaymentType.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PaymentType);
			
			//凭证号
			self.VoucherNo = ko.observable(entity.VoucherNo);
			self.VoucherNo.subscribe(function (oldValue) {
				//todo
			}, self.VoucherNo, "beforeChange");
			self.VoucherNo.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.VoucherNo);
			
			//完结日期
			self.PayDate = ko.observable(entity.PayDate);
			self.PayDate.subscribe(function (oldValue) {
				//todo
			}, self.PayDate, "beforeChange");
			self.PayDate.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.PayDate);
			
			//受理银行
			self.BankCode = ko.observable(entity.BankCode);
			self.BankCode.subscribe(function (oldValue) {
				//todo
			}, self.BankCode, "beforeChange");
			self.BankCode.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankCode);
			
			//受理银行
			self.BankName = ko.observable(entity.BankName);
			self.BankName.subscribe(function (oldValue) {
				//todo
			}, self.BankName, "beforeChange");
			self.BankName.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankName);
			
			//银行账户
			self.BankAccount = ko.observable(entity.BankAccount);
			self.BankAccount.subscribe(function (oldValue) {
				//todo
			}, self.BankAccount, "beforeChange");
			self.BankAccount.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.BankAccount);
			
			//手续费币种
			self.CommiessionCurrency = ko.observable(entity.CommiessionCurrency);
			self.CommiessionCurrency.subscribe(function (oldValue) {
				//todo
			}, self.CommiessionCurrency, "beforeChange");
			self.CommiessionCurrency.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.CommiessionCurrency);
			
			//手续费
			self.Commiession = ko.observable(entity.Commiession);
			self.Commiession.subscribe(function (oldValue) {
				//todo
			}, self.Commiession, "beforeChange");
			self.Commiession.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.Commiession);
			
			//是否记账
			self.IsJE = ko.observable(entity.IsJE);
			self.IsJE.subscribe(function (oldValue) {
				//todo
			}, self.IsJE, "beforeChange");
			self.IsJE.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.IsJE);
			
			//财务凭证号
			self.JournalEntry = ko.observable(entity.JournalEntry);
			self.JournalEntry.subscribe(function (oldValue) {
				//todo
			}, self.JournalEntry, "beforeChange");
			self.JournalEntry.subscribe(function (newValue) {
				if (self.UIStatus() !== undefined) {
					if (self.UIStatus() === "Original"){
						self.UIStatus("Modify");
						self.Status(true);
						myModel.Status(true);
					}
				}
			}, self.JournalEntry);
					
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
			
			//发票明细 - 集合
			self.ReceiptInvoiceLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReceiptInvoiceLines, myModel.ReceiptInvoiceLine));
			self.ReceiptInvoiceLines.subscribe(function (oldValue) {
				//todo
			}, self.ReceiptInvoiceLines, "beforeChange");
			self.ReceiptInvoiceLines.subscribe(function (newValue) {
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
			}, self.ReceiptInvoiceLines);
			
			//收款开票行 - 来源单据 - 集合
			self.ReceiptInvoiceSources = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReceiptInvoiceSources, myModel.ReceiptInvoiceSource));
			self.ReceiptInvoiceSources.subscribe(function (oldValue) {
				//todo
			}, self.ReceiptInvoiceSources, "beforeChange");
			self.ReceiptInvoiceSources.subscribe(function (newValue) {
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
			}, self.ReceiptInvoiceSources);
			
			//收款开票行 - 发票项目 - 集合
			self.ReceiptInvoiceInvoiceItems = ko.observableArray(Common.Utilities.arrayModelmapping(entity.ReceiptInvoiceInvoiceItems, myModel.ReceiptInvoiceInvoiceItem));
			self.ReceiptInvoiceInvoiceItems.subscribe(function (oldValue) {
				//todo
			}, self.ReceiptInvoiceInvoiceItems, "beforeChange");
			self.ReceiptInvoiceInvoiceItems.subscribe(function (newValue) {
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
			}, self.ReceiptInvoiceInvoiceItems);
			
			/***************************************************************************/
		};

    }
    return entityModel;
});

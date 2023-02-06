/**************************************************************
    MagicBox自动生成
    "Payment" - 付款单
***************************************************************/
require.config({
    //版本号
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {

    },
});
define([], function() {
    var entityModel = function() {
        //数据model
        var myModel = this;

        //Model状态
        myModel.Status = ko.observable(false);

        //付款单明细
        myModel.PaymentDetailLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //单据编号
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

            //报销类型
            self.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
            self.ReimbursementTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.ReimbursementTypeCode, "beforeChange");
            self.ReimbursementTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementTypeName);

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

            //单据张数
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

            //发票类型
            self.VatCode = ko.observable(entity.VatCode);
            self.VatCode.subscribe(function (oldValue) {
                //todo
            }, self.VatCode, "beforeChange");
            self.VatCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceNo);

            //币种
            self.Currency = ko.observable(entity.Currency);
            self.Currency.subscribe(function (oldValue) {
                //todo
            }, self.Currency, "beforeChange");
            self.Currency.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Currency);

            //图片名称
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

            //图片路径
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

        //付款申请分摊指定明细
        myModel.PaymentDividingLine = function(entity) {
            var self = this;

            self.Status = ko.observable(false);


            //单据编号
            self.DocEntry = ko.observable(entity.DocEntry);
            self.DocEntry.subscribe(function(oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocEntry);

            //行号
            self.LineNum = ko.observable(entity.LineNum);
            self.LineNum.subscribe(function(oldValue) {
                //todo
            }, self.LineNum, "beforeChange");
            self.LineNum.subscribe(function(newValue) {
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
            self.ObjectType.subscribe(function(oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function(newValue) {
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
            self.VisibleOrder.subscribe(function(oldValue) {
                //todo
            }, self.VisibleOrder, "beforeChange");
            self.VisibleOrder.subscribe(function(newValue) {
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
            self.Version.subscribe(function(oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function(newValue) {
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
            self.Remarks.subscribe(function(oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function(newValue) {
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
            self.LineStatus.subscribe(function(oldValue) {
                //todo
            }, self.LineStatus, "beforeChange");
            self.LineStatus.subscribe(function(newValue) {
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
            self.Closed.subscribe(function(oldValue) {
                //todo
            }, self.Closed, "beforeChange");
            self.Closed.subscribe(function(newValue) {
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
            self.Canceled.subscribe(function(oldValue) {
                //todo
            }, self.Canceled, "beforeChange");
            self.Canceled.subscribe(function(newValue) {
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
            self.Amount.subscribe(function(oldValue) {
                //todo
            }, self.Amount, "beforeChange");
            self.Amount.subscribe(function(newValue) {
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
            self.Count.subscribe(function(oldValue) {
                //todo
            }, self.Count, "beforeChange");
            self.Count.subscribe(function(newValue) {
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
            self.InvOrganizationCode.subscribe(function(oldValue) {
                //todo
            }, self.InvOrganizationCode, "beforeChange");
            self.InvOrganizationCode.subscribe(function(newValue) {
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
            self.InvOrganizationName.subscribe(function(oldValue) {
                //todo
            }, self.InvOrganizationName, "beforeChange");
            self.InvOrganizationName.subscribe(function(newValue) {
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
            self.EmployeeId.subscribe(function(oldValue) {
                //todo
            }, self.EmployeeId, "beforeChange");
            self.EmployeeId.subscribe(function(newValue) {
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
            self.EmployeeName.subscribe(function(oldValue) {
                //todo
            }, self.EmployeeName, "beforeChange");
            self.EmployeeName.subscribe(function(newValue) {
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
            self.DocDate.subscribe(function(oldValue) {
                //todo
            }, self.DocDate, "beforeChange");
            self.DocDate.subscribe(function(newValue) {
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
            self.UIStatus.subscribe(function(oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function(newValue) {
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

        //付款明细
        myModel.PaymentLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //单据编号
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

            //申请人(视图字段)
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function (oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Creator);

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

            //基础单据类型名称
            self.BaseTypeName = ko.observable(entity.BaseTypeName);
            self.BaseTypeName.subscribe(function (oldValue) {
                //todo
            }, self.BaseTypeName, "beforeChange");
            self.BaseTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseTypeName);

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

            //基础单据编号
            self.BaseNum = ko.observable(entity.BaseNum);
            self.BaseNum.subscribe(function (oldValue) {
                //todo
            }, self.BaseNum, "beforeChange");
            self.BaseNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseNum);

            //报销类型
            self.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
            self.ReimbursementTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.ReimbursementTypeCode, "beforeChange");
            self.ReimbursementTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementTypeName);

            //付款金额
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

        //文件管理明细
        myModel.PaymentAttLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //单据编号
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



        //冲应付款明细
        myModel.PaymentAccountsPayableLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);


            //单据编号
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

            //付款金额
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

            //原单未清金额
            self.OpenAmount = ko.observable(entity.OpenAmount);
            self.OpenAmount.subscribe(function (oldValue) {
                //todo
            }, self.OpenAmount, "beforeChange");
            self.OpenAmount.subscribe(function (newValue) {

                //数据变化时发生
                if (callbackObject !== undefined) {
                    callbackObject["OpenAmountChanged"](self, newValue);
                }

                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OpenAmount);

            //总额
            self.TotalAmount = ko.observable(entity.TotalAmount);
            self.TotalAmount.subscribe(function (oldValue) {
                //todo
            }, self.TotalAmount, "beforeChange");
            self.TotalAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TotalAmount);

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

        //付款单
        myModel.Payment = function(entity) {
            var self = this;

            self.Status = ko.observable(false);

            //复选框
            self.Choosed = ko.observable(entity.Choosed);
            self.Choosed.subscribe(function(oldValue) {
                //todo
            }, self.Choosed, "beforeChange");
            self.Choosed.subscribe(function(newValue) {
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
            self.DocEntry.subscribe(function(oldValue) {
                //todo
            }, self.DocEntry, "beforeChange");
            self.DocEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocEntry);

            //单据编码
            self.DocNum = ko.observable(entity.DocNum);
            self.DocNum.subscribe(function(oldValue) {
                //todo
            }, self.DocNum, "beforeChange");
            self.DocNum.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocNum);
           
            //对象
            self.ObjectType = ko.observable(entity.ObjectType);
            self.ObjectType.subscribe(function(oldValue) {
                //todo
            }, self.ObjectType, "beforeChange");
            self.ObjectType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ObjectType);

            //创建人Id
            self.CreatorId = ko.observable(entity.CreatorId);
            self.CreatorId.subscribe(function(oldValue) {
                //todo
            }, self.CreatorId, "beforeChange");
            self.CreatorId.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreatorId);

            //创建人名称
            self.Creator = ko.observable(entity.Creator);
            self.Creator.subscribe(function(oldValue) {
                //todo
            }, self.Creator, "beforeChange");
            self.Creator.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Creator);

            //创建时间
            self.CreateDate = ko.observable(entity.CreateDate);
            self.CreateDate.subscribe(function(oldValue) {
                //todo
            }, self.CreateDate, "beforeChange");
            self.CreateDate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CreateDate);

            //更新人Id
            self.UpdatorId = ko.observable(entity.UpdatorId);
            self.UpdatorId.subscribe(function(oldValue) {
                //todo
            }, self.UpdatorId, "beforeChange");
            self.UpdatorId.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdatorId);

            //更新人名称
            self.Updator = ko.observable(entity.Updator);
            self.Updator.subscribe(function(oldValue) {
                //todo
            }, self.Updator, "beforeChange");
            self.Updator.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Updator);

            //更新时间
            self.UpdateDate = ko.observable(entity.UpdateDate);
            self.UpdateDate.subscribe(function(oldValue) {
                //todo
            }, self.UpdateDate, "beforeChange");
            self.UpdateDate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UpdateDate);

            //数据版本
            self.Version = ko.observable(entity.Version);
            self.Version.subscribe(function(oldValue) {
                //todo
            }, self.Version, "beforeChange");
            self.Version.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Version);

            //取消
            self.Canceled = ko.observable(entity.Canceled);
            self.Canceled.subscribe(function(oldValue) {
                //todo
            }, self.Canceled, "beforeChange");
            self.Canceled.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Canceled);

            //关闭
            self.Closed = ko.observable(entity.Closed);
            self.Closed.subscribe(function(oldValue) {
                //todo
            }, self.Closed, "beforeChange");
            self.Closed.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Closed);

            //单据状态
            self.DocStatus = ko.observable(entity.DocStatus);
            self.DocStatus.subscribe(function(oldValue) {
                //todo
            }, self.DocStatus, "beforeChange");
            self.DocStatus.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocStatus);

            //审批
            self.Approve = ko.observable(entity.Approve);
            self.Approve.subscribe(function(oldValue) {
                //todo
            }, self.Approve, "beforeChange");
            self.Approve.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Approve);

            //审批状态
            self.ApproveStatus = ko.observable(entity.ApproveStatus);
            self.ApproveStatus.subscribe(function(oldValue) {
                //todo
            }, self.ApproveStatus, "beforeChange");
            self.ApproveStatus.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveStatus);

            //审批意见
            self.ApproveComments = ko.observable(entity.ApproveComments);
            self.ApproveComments.subscribe(function(oldValue) {
                //todo
            }, self.ApproveComments, "beforeChange");
            self.ApproveComments.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveComments);

            //审批流水号
            self.ApproveNoteEntry = ko.observable(entity.ApproveNoteEntry);
            self.ApproveNoteEntry.subscribe(function(oldValue) {
                //todo
            }, self.ApproveNoteEntry, "beforeChange");
            self.ApproveNoteEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApproveNoteEntry);

            //审批次数
            self.ApprovalCount = ko.observable(entity.ApprovalCount);
            self.ApprovalCount.subscribe(function(oldValue) {
                //todo
            }, self.ApprovalCount, "beforeChange");
            self.ApprovalCount.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ApprovalCount);

            //付费的客户公司Id
            self.CompanyId = ko.observable(entity.CompanyId);
            self.CompanyId.subscribe(function(oldValue) {
                //todo
            }, self.CompanyId, "beforeChange");
            self.CompanyId.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyId);

            //付费的客户公司
            self.CompanyName = ko.observable(entity.CompanyName);
            self.CompanyName.subscribe(function(oldValue) {
                //todo
            }, self.CompanyName, "beforeChange");
            self.CompanyName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyName);

            //备注
            self.Remarks = ko.observable(entity.Remarks);
            self.Remarks.subscribe(function(oldValue) {
                //todo
            }, self.Remarks, "beforeChange");
            self.Remarks.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

            //最终状态
            self.FinalState = ko.observable(entity.FinalState);
            self.FinalState.subscribe(function(oldValue) {
                //todo
            }, self.FinalState, "beforeChange");
            self.FinalState.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FinalState);

            //最晚付款日期
            self.DocDate = ko.observable(entity.DocDate);
            self.DocDate.subscribe(function(oldValue) {
                //todo
            }, self.DocDate, "beforeChange");
            self.DocDate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocDate);

            //业务伙伴编码
            self.BPCode = ko.observable(entity.BPCode);
            self.BPCode.subscribe(function(oldValue) {
                //todo
            }, self.BPCode, "beforeChange");
            self.BPCode.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BPCode);

            //业务伙伴名称
            self.BPName = ko.observable(entity.BPName);
            self.BPName.subscribe(function(oldValue) {
                //todo
            }, self.BPName, "beforeChange");
            self.BPName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BPName);

            //开户银行
            self.Bank = ko.observable(entity.Bank);
            self.Bank.subscribe(function(oldValue) {
                //todo
            }, self.Bank, "beforeChange");
            self.Bank.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Bank);

            //开户名
            self.AccountName = ko.observable(entity.AccountName);
            self.AccountName.subscribe(function(oldValue) {
                //todo
            }, self.AccountName, "beforeChange");
            self.AccountName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AccountName);

            //账号
            self.AccountCode = ko.observable(entity.AccountCode);
            self.AccountCode.subscribe(function(oldValue) {
                //todo
            }, self.AccountCode, "beforeChange");
            self.AccountCode.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AccountCode);

            //币种
            self.Currency = ko.observable(entity.Currency);
            self.Currency.subscribe(function(oldValue) {
                //todo
            }, self.Currency, "beforeChange");
            self.Currency.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Currency);

            //费用类型Code
            self.CostTypeCode = ko.observable(entity.CostTypeCode);
            self.CostTypeCode.subscribe(function(oldValue) {
                //todo
            }, self.CostTypeCode, "beforeChange");
            self.CostTypeCode.subscribe(function(newValue) {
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
            self.CostTypeName.subscribe(function(oldValue) {
                //todo
            }, self.CostTypeName, "beforeChange");
            self.CostTypeName.subscribe(function(newValue) {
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
            self.CostTypeType.subscribe(function(oldValue) {
                //todo
            }, self.CostTypeType, "beforeChange");
            self.CostTypeType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CostTypeType);


            //是否冲应付款
            self.IsRepaymentAccountsPayable = ko.observable(entity.IsRepaymentAccountsPayable);
            self.IsRepaymentAccountsPayable.subscribe(function (oldValue) {
                //todo
            }, self.IsRepaymentAccountsPayable, "beforeChange");
            self.IsRepaymentAccountsPayable.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsRepaymentAccountsPayable);

            //合同Id
            self.ContractEntry = ko.observable(entity.ContractEntry);
            self.ContractEntry.subscribe(function(oldValue) {
                //todo
            }, self.ContractEntry, "beforeChange");
            self.ContractEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContractEntry);

            //合同编码
            self.ContractCode = ko.observable(entity.ContractCode);
            self.ContractCode.subscribe(function(oldValue) {
                //todo
            }, self.ContractCode, "beforeChange");
            self.ContractCode.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContractCode);

            //合同名称
            self.ContractName = ko.observable(entity.ContractName);
            self.ContractName.subscribe(function(oldValue) {
                //todo
            }, self.ContractName, "beforeChange");
            self.ContractName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContractName);

            //合同条款
            self.ContractTerm = ko.observable(entity.ContractTerm);
            self.ContractTerm.subscribe(function(oldValue) {
                //todo
            }, self.ContractTerm, "beforeChange");
            self.ContractTerm.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContractTerm);

            //类型
            self.ReimbursementType = ko.observable(entity.ReimbursementType);
            self.ReimbursementType.subscribe(function(oldValue) {
                //todo
            }, self.ReimbursementType, "beforeChange");
            self.ReimbursementType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementType);

            //分摊类型
            self.ShareType = ko.observable(entity.ShareType);
            self.ShareType.subscribe(function(oldValue) {
                //todo
            }, self.ShareType, "beforeChange");
            self.ShareType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ShareType);

            //支付方式
            self.PayType = ko.observable(entity.PayType);
            self.PayType.subscribe(function(oldValue) {
                //todo
            }, self.PayType, "beforeChange");
            self.PayType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayType);

            //支付方式代码
            self.PaymentTypeCode = ko.observable(entity.PaymentTypeCode);
            self.PaymentTypeCode.subscribe(function (oldValue) {
                //todo
            }, self.PaymentTypeCode, "beforeChange");
            self.PaymentTypeCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PaymentTypeCode);

            //支付方式名称
            self.PaymentTypeName = ko.observable(entity.PaymentTypeName);
            self.PaymentTypeName.subscribe(function (oldValue) {
                //todo
            }, self.PaymentTypeName, "beforeChange");
            self.PaymentTypeName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PaymentTypeName);

            //是否需要开票
            self.Invoice = ko.observable(entity.Invoice);
            self.Invoice.subscribe(function(oldValue) {
                //todo
            }, self.Invoice, "beforeChange");
            self.Invoice.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Invoice);

            //是否先票后款
            self.InvoiceFirst = ko.observable(entity.InvoiceFirst);
            self.InvoiceFirst.subscribe(function(oldValue) {
                //todo
            }, self.InvoiceFirst, "beforeChange");
            self.InvoiceFirst.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceFirst);

            //需支付金额
            self.Amount = ko.observable(entity.Amount);
            self.Amount.subscribe(function(oldValue) {
                //todo
            }, self.Amount, "beforeChange");
            self.Amount.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Amount);

            //汇兑损益
            self.ExchangeLoss = ko.observable(entity.ExchangeLoss);
            self.ExchangeLoss.subscribe(function (oldValue) {
                //todo
            }, self.ExchangeLoss, "beforeChange");
            self.ExchangeLoss.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ExchangeLosss);

            //原币金额
            self.FcMoney = ko.observable(entity.FcMoney);
            self.FcMoney.subscribe(function (oldValue) {
                //todo
            }, self.FcMoney, "beforeChange");
            self.FcMoney.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FcMoney);

            //手续费币种
            self.FcCurrency = ko.observable(entity.FcCurrency);
            self.FcCurrency.subscribe(function (oldValue) {
                //todo
            }, self.FcCurrency, "beforeChange");
            self.FcCurrency.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FcCurrency);

            //兑换汇率
            self.ExchRate = ko.observable(entity.ExchRate);
            self.ExchRate.subscribe(function (oldValue) {
                //todo
            }, self.ExchRate, "beforeChange");
            self.ExchRate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ExchRate);

            //所属公司Id
            self.InvCompanyId = ko.observable(entity.InvCompanyId);
            self.InvCompanyId.subscribe(function(oldValue) {
                //todo
            }, self.InvCompanyId, "beforeChange");
            self.InvCompanyId.subscribe(function(newValue) {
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
            self.InvCompanyName.subscribe(function(oldValue) {
                //todo
            }, self.InvCompanyName, "beforeChange");
            self.InvCompanyName.subscribe(function(newValue) {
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
            self.InvOrganizationCode.subscribe(function(oldValue) {
                //todo
            }, self.InvOrganizationCode, "beforeChange");
            self.InvOrganizationCode.subscribe(function(newValue) {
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
            self.InvOrganizationName.subscribe(function(oldValue) {
                //todo
            }, self.InvOrganizationName, "beforeChange");
            self.InvOrganizationName.subscribe(function(newValue) {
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
            self.BaseType.subscribe(function(oldValue) {
                //todo
            }, self.BaseType, "beforeChange");
            self.BaseType.subscribe(function(newValue) {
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
            self.BaseEntry.subscribe(function(oldValue) {
                //todo
            }, self.BaseEntry, "beforeChange");
            self.BaseEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseEntry);

            //支付方式
            self.PaymentType = ko.observable(entity.PaymentType);
            self.PaymentType.subscribe(function(oldValue) {
                //todo
            }, self.PaymentType, "beforeChange");
            self.PaymentType.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PaymentType);

            //凭证号
            self.VoucherNo = ko.observable(entity.VoucherNo);
            self.VoucherNo.subscribe(function(oldValue) {
                //todo
            }, self.VoucherNo, "beforeChange");
            self.VoucherNo.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VoucherNo);

            //付款日期
            self.PayDate = ko.observable(entity.PayDate);
            self.PayDate.subscribe(function(oldValue) {
                //todo
            }, self.PayDate, "beforeChange");
            self.PayDate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayDate);

            //受理银行
            self.BankCode = ko.observable(entity.BankCode);
            self.BankCode.subscribe(function(oldValue) {
                //todo
            }, self.BankCode, "beforeChange");
            self.BankCode.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankCode);

            //受理银行
            self.BankName = ko.observable(entity.BankName);
            self.BankName.subscribe(function(oldValue) {
                //todo
            }, self.BankName, "beforeChange");
            self.BankName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankName);

            //银行账户
            self.BankAccount = ko.observable(entity.BankAccount);
            self.BankAccount.subscribe(function(oldValue) {
                //todo
            }, self.BankAccount, "beforeChange");
            self.BankAccount.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BankAccount);

            //手续费币种
            self.CommiessionCurrency = ko.observable(entity.CommiessionCurrency);
            self.CommiessionCurrency.subscribe(function(oldValue) {
                //todo
            }, self.CommiessionCurrency, "beforeChange");
            self.CommiessionCurrency.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CommiessionCurrency);

            //手续费
            self.Commiession = ko.observable(entity.Commiession);
            self.Commiession.subscribe(function(oldValue) {
                //todo
            }, self.Commiession, "beforeChange");
            self.Commiession.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Commiession);

            //支付水单
            self.Attachments = ko.observable(entity.Attachments);
            self.Attachments.subscribe(function(oldValue) {
                //todo
            }, self.Attachments, "beforeChange");
            self.Attachments.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Attachments);

            //是否记账
            self.IsJE = ko.observable(entity.IsJE);
            self.IsJE.subscribe(function(oldValue) {
                //todo
            }, self.IsJE, "beforeChange");
            self.IsJE.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsJE);

            //财务凭证号
            self.JournalEntry = ko.observable(entity.JournalEntry);
            self.JournalEntry.subscribe(function(oldValue) {
                //todo
            }, self.JournalEntry, "beforeChange");
            self.JournalEntry.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JournalEntry);

            //发票类型
            self.VatCode = ko.observable(entity.VatCode);
            self.VatCode.subscribe(function(oldValue) {
                //todo
            }, self.VatCode, "beforeChange");
            self.VatCode.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VatCode);

            //发票类型名称
            self.VatName = ko.observable(entity.VatName);
            self.VatName.subscribe(function(oldValue) {
                //todo
            }, self.VatName, "beforeChange");
            self.VatName.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VatName);

            //税率
            self.VatRate = ko.observable(entity.VatRate);
            self.VatRate.subscribe(function(oldValue) {
                //todo
            }, self.VatRate, "beforeChange");
            self.VatRate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VatRate);

            //发票日期
            self.InvoiceDate = ko.observable(entity.InvoiceDate);
            self.InvoiceDate.subscribe(function(oldValue) {
                //todo
            }, self.InvoiceDate, "beforeChange");
            self.InvoiceDate.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceDate);

            //发票号
            self.InvoiceNo = ko.observable(entity.InvoiceNo);
            self.InvoiceNo.subscribe(function(oldValue) {
                //todo
            }, self.InvoiceNo, "beforeChange");
            self.InvoiceNo.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceNo);

            //单据张数
            self.InvoiceQty = ko.observable(entity.InvoiceQty);
            self.InvoiceQty.subscribe(function(oldValue) {
                //todo
            }, self.InvoiceQty, "beforeChange");
            self.InvoiceQty.subscribe(function(newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceQty);

            //附件
            self.Enclosure = ko.observable(entity.Enclosure);
            self.Enclosure.subscribe(function (oldValue) {
                //todo
            }, self.Enclosure, "beforeChange");
            self.Enclosure.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Enclosure);

            //附件名称
            self.EnclosureName = ko.observable(entity.EnclosureName);
            self.EnclosureName.subscribe(function (oldValue) {
                //todo
            }, self.EnclosureName, "beforeChange");
            self.EnclosureName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.EnclosureName);

            //后补发票
            self.IsWaitInvoice = ko.observable(entity.IsWaitInvoice);
            self.IsWaitInvoice.subscribe(function (oldValue) {
                //todo
            }, self.IsWaitInvoice, "beforeChange");
            self.IsWaitInvoice.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsWaitInvoice);

            //其他提示
            self.OtherTip = ko.observable(entity.OtherTip);
            self.OtherTip.subscribe(function (oldValue) {
                //todo
            }, self.OtherTip, "beforeChange");
            self.OtherTip.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OtherTip);

            //付款单类型
            self.PaymentOrderType = ko.observable(entity.PaymentOrderType);
            self.PaymentOrderType.subscribe(function (oldValue) {
                //todo
            }, self.PaymentOrderType, "beforeChange");
            self.PaymentOrderType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PaymentOrderType);    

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

            //私人费用人Id
            self.EmployeePersonId = ko.observable(entity.EmployeePersonId);
            self.EmployeePersonId.subscribe(function (oldValue) {
                //todo
            }, self.EmployeePersonId, "beforeChange");
            self.EmployeePersonId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.EmployeePersonId);

            //私人费用人名称
            self.EmployeePersonName = ko.observable(entity.EmployeePersonName);
            self.EmployeePersonName.subscribe(function (oldValue) {
                //todo
            }, self.EmployeePersonName, "beforeChange");
            self.EmployeePersonName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.EmployeePersonName);

            //UI状态
            self.UIStatus = ko.observable(entity.UIStatus);
            self.UIStatus.subscribe(function(oldValue) {
                //todo
            }, self.UIStatus, "beforeChange");
            self.UIStatus.subscribe(function(newValue) {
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

            //付款单明细 - 集合
            self.PaymentDetailLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.PaymentDetailLines, myModel.PaymentDetailLine));
            self.PaymentDetailLines.subscribe(function (oldValue) {
                //todo
            }, self.PaymentDetailLines, "beforeChange");
            self.PaymentDetailLines.subscribe(function (newValue) {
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
            }, self.PaymentDetailLines);

            //文件管理明细 - 集合
            self.PaymentAttLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.PaymentAttLines, myModel.PaymentAttLine));
            self.PaymentAttLines.subscribe(function (oldValue) {
                //todo
            }, self.PaymentAttLines, "beforeChange");
            self.PaymentAttLines.subscribe(function (newValue) {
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
            }, self.PaymentAttLines);


            /***************************************************************************/

            //付款申请分摊指定明细 - 集合
            self.PaymentDividingLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.PaymentDividingLines, myModel.PaymentDividingLine));
            self.PaymentDividingLines.subscribe(function(oldValue) {
                //todo
            }, self.PaymentDividingLines, "beforeChange");
            self.PaymentDividingLines.subscribe(function(newValue) {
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
            }, self.PaymentDividingLines);

            //付款明细 - 集合
            self.PaymentLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.PaymentLines, myModel.PaymentLine));
            self.PaymentLines.subscribe(function (oldValue) {
                //todo
            }, self.PaymentLines, "beforeChange");
            self.PaymentLines.subscribe(function (newValue) {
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
            }, self.PaymentLines);


            //冲应付款明细 - 集合
            self.PaymentAccountsPayableLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.PaymentAccountsPayableLines, myModel.PaymentAccountsPayableLine));
            self.PaymentAccountsPayableLines.subscribe(function (oldValue) {
                //todo
            }, self.PaymentAccountsPayableLines, "beforeChange");
            self.PaymentAccountsPayableLines.subscribe(function (newValue) {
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
            }, self.PaymentAccountsPayableLines);

            /***************************************************************************/

        };

    }
    return entityModel;
});

/**************************************************************
    MagicBox自动生成
    "Collection" - 收款单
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

        //收款开票单据
        myModel.CollectionSource = function (entity) {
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

            //单据号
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

        //收款明细
        myModel.CollectionLine = function (entity) {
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

            //源单据编号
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

            //还款金额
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

            //预付款总额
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

            //付款日期
            self.PrepaymentDate = ko.observable(entity.PrepaymentDate);
            self.PrepaymentDate.subscribe(function (oldValue) {
                //todo
            }, self.PrepaymentDate, "beforeChange");
            self.PrepaymentDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PrepaymentDate);

            //预付款原因
            self.PrepaymentReason = ko.observable(entity.PrepaymentReason);
            self.PrepaymentReason.subscribe(function (oldValue) {
                //todo
            }, self.PrepaymentReason, "beforeChange");
            self.PrepaymentReason.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PrepaymentReason);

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
        //冲预收款明细
        myModel.CollectionAdvanceReceiveLine = function (entity) {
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

            //基础单据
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


            //费用类型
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

            //所属公司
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

            //所属部门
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

            //应付款备注
            self.AccRemarks = ko.observable(entity.AccRemarks);
            self.AccRemarks.subscribe(function (oldValue) {
                //todo
            }, self.AccRemarks, "beforeChange");
            self.AccRemarks.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AccRemarks);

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
        };

        //收款单
        myModel.Collection = function (entity) {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Remarks);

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

            //最终状态
            self.FinalState = ko.observable(entity.FinalState);
            self.FinalState.subscribe(function (oldValue) {
                //todo
            }, self.FinalState, "beforeChange");
            self.FinalState.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FinalState);

            //单据日期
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

            //业务伙伴编码
            self.BPCode = ko.observable(entity.BPCode);
            self.BPCode.subscribe(function (oldValue) {
                //todo
            }, self.BPCode, "beforeChange");
            self.BPCode.subscribe(function (newValue) {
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
            self.BPName.subscribe(function (oldValue) {
                //todo
            }, self.BPName, "beforeChange");
            self.BPName.subscribe(function (newValue) {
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
            self.Bank.subscribe(function (oldValue) {
                //todo
            }, self.Bank, "beforeChange");
            self.Bank.subscribe(function (newValue) {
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
            self.AccountName.subscribe(function (oldValue) {
                //todo
            }, self.AccountName, "beforeChange");
            self.AccountName.subscribe(function (newValue) {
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
            self.AccountCode.subscribe(function (oldValue) {
                //todo
            }, self.AccountCode, "beforeChange");
            self.AccountCode.subscribe(function (newValue) {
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

            //合同Id
            self.ContractEntry = ko.observable(entity.ContractEntry);
            self.ContractEntry.subscribe(function (oldValue) {
                //todo
            }, self.ContractEntry, "beforeChange");
            self.ContractEntry.subscribe(function (newValue) {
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
            self.ContractCode.subscribe(function (oldValue) {
                //todo
            }, self.ContractCode, "beforeChange");
            self.ContractCode.subscribe(function (newValue) {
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
            self.ContractName.subscribe(function (oldValue) {
                //todo
            }, self.ContractName, "beforeChange");
            self.ContractName.subscribe(function (newValue) {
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
            self.ContractTerm.subscribe(function (oldValue) {
                //todo
            }, self.ContractTerm, "beforeChange");
            self.ContractTerm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ContractTerm);

            //支付方式
            self.PayType = ko.observable(entity.PayType);
            self.PayType.subscribe(function (oldValue) {
                //todo
            }, self.PayType, "beforeChange");
            self.PayType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayType);

            //是否需要开票
            self.Invoice = ko.observable(entity.Invoice);
            self.Invoice.subscribe(function (oldValue) {
                //todo
            }, self.Invoice, "beforeChange");
            self.Invoice.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Invoice);

            //是否冲预付款
            self.IsHasPrepayLine = ko.observable(entity.IsHasPrepayLine);
            self.IsHasPrepayLine.subscribe(function (oldValue) {
                //todo
            }, self.IsHasPrepayLine, "beforeChange");
            self.IsHasPrepayLine.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsHasPrepayLine);

            //是否冲预收款
            self.IsRepaymentReceive = ko.observable(entity.IsRepaymentReceive);
            self.IsRepaymentReceive.subscribe(function (oldValue) {
                //todo
            }, self.IsRepaymentReceive, "beforeChange");
            self.IsRepaymentReceive.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsRepaymentReceive);

            //客户类型
            self.CustType = ko.observable(entity.CustType);
            self.CustType.subscribe(function (oldValue) {
                //todo
            }, self.CustType, "beforeChange");
            self.CustType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustType);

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

            //基础单据DocNum（数据库没有这个字段）
            self.BaseDocNum = ko.observable(entity.BaseDocNum);
            self.BaseDocNum.subscribe(function (oldValue) {
                //todo
            }, self.BaseDocNum, "beforeChange");
            self.BaseDocNum.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BaseDocNum);

            //支付方式
            self.CollectionType = ko.observable(entity.CollectionType);
            self.CollectionType.subscribe(function (oldValue) {
                //todo
            }, self.CollectionType, "beforeChange");
            self.CollectionType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CollectionType);

            //凭证号
            self.VoucherNo = ko.observable(entity.VoucherNo);
            self.VoucherNo.subscribe(function (oldValue) {
                //todo
            }, self.VoucherNo, "beforeChange");
            self.VoucherNo.subscribe(function (newValue) {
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
            self.PayDate.subscribe(function (oldValue) {
                //todo
            }, self.PayDate, "beforeChange");
            self.PayDate.subscribe(function (newValue) {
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
            self.BankCode.subscribe(function (oldValue) {
                //todo
            }, self.BankCode, "beforeChange");
            self.BankCode.subscribe(function (newValue) {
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
            self.BankName.subscribe(function (oldValue) {
                //todo
            }, self.BankName, "beforeChange");
            self.BankName.subscribe(function (newValue) {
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
            self.BankAccount.subscribe(function (oldValue) {
                //todo
            }, self.BankAccount, "beforeChange");
            self.BankAccount.subscribe(function (newValue) {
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
            self.CommiessionCurrency.subscribe(function (oldValue) {
                //todo
            }, self.CommiessionCurrency, "beforeChange");
            self.CommiessionCurrency.subscribe(function (newValue) {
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
            self.Commiession.subscribe(function (oldValue) {
                //todo
            }, self.Commiession, "beforeChange");
            self.Commiession.subscribe(function (newValue) {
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
            self.Attachments.subscribe(function (oldValue) {
                //todo
            }, self.Attachments, "beforeChange");
            self.Attachments.subscribe(function (newValue) {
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
            self.IsJE.subscribe(function (oldValue) {
                //todo
            }, self.IsJE, "beforeChange");
            self.IsJE.subscribe(function (newValue) {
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
            self.JournalEntry.subscribe(function (oldValue) {
                //todo
            }, self.JournalEntry, "beforeChange");
            self.JournalEntry.subscribe(function (newValue) {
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

            //发票日期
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

            //发票号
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

            //单据张数
            self.InvoiceQty = ko.observable(entity.InvoiceQty);
            self.InvoiceQty.subscribe(function (oldValue) {
                //todo
            }, self.InvoiceQty, "beforeChange");
            self.InvoiceQty.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvoiceQty);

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

            //报销类型
            self.ReimbursementType = ko.observable(entity.ReimbursementType);
            self.ReimbursementType.subscribe(function (oldValue) {
                //todo
            }, self.ReimbursementType, "beforeChange");
            self.ReimbursementType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReimbursementType);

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

            //收款开票单据 - 集合
            self.CollectionSources = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CollectionSources, myModel.CollectionSource));
            self.CollectionSources.subscribe(function (oldValue) {
                //todo
            }, self.CollectionSources, "beforeChange");
            self.CollectionSources.subscribe(function (newValue) {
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
            }, self.CollectionSources);

            /***************************************************************************/
            //收款冲预付款 - 集合
            self.CollectionLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CollectionLines, myModel.CollectionLine));
            self.CollectionLines.subscribe(function (oldValue) {
                //todo
            }, self.CollectionLines, "beforeChange");
            self.CollectionLines.subscribe(function (newValue) {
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
            }, self.CollectionLines);

            /***************************************************************************/
            //冲预收款单 - 集合
            self.CollectionAdvanceReceiveLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.CollectionAdvanceReceiveLines, myModel.CollectionAdvanceReceiveLine));
            self.CollectionAdvanceReceiveLines.subscribe(function (oldValue) {
                //todo
            }, self.CollectionAdvanceReceiveLines, "beforeChange");
            self.CollectionAdvanceReceiveLines.subscribe(function (newValue) {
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
            }, self.CollectionAdvanceReceiveLines);
        };

    }
    return entityModel;
});

/**************************************************************
    MagicBox自动生成
    "BusinesstravelRequest" - 差旅费申请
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

        //差旅费申请明细
        myModel.BusinesstravelRequestLine = function (entity) {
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

            //出差补贴金额
            self.AllowanceAmount = ko.observable(entity.AllowanceAmount);
            self.AllowanceAmount.subscribe(function (oldValue) {
                //todo
            }, self.AllowanceAmount, "beforeChange");
            self.AllowanceAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AllowanceAmount);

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

            //报销日期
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

            //明细分类
            self.DetailType = ko.observable(entity.DetailType);
            self.DetailType.subscribe(function (oldValue) {
                //todo
            }, self.DetailType, "beforeChange");
            self.DetailType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DetailType);

            //出发日期
            self.DocDateStart = ko.observable(entity.DocDateStart);
            self.DocDateStart.subscribe(function (oldValue) {
                //todo
            }, self.DocDateStart, "beforeChange");
            self.DocDateStart.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocDateStart);

            //到达日期
            self.DocDateArrive = ko.observable(entity.DocDateArrive);
            self.DocDateArrive.subscribe(function (oldValue) {
                //todo
            }, self.DocDateArrive, "beforeChange");
            self.DocDateArrive.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DocDateArrive);

            //出发地点
            self.StartPlace = ko.observable(entity.StartPlace);
            self.StartPlace.subscribe(function (oldValue) {
                //todo
            }, self.StartPlace, "beforeChange");
            self.StartPlace.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.StartPlace);

            //达到地点
            self.ArrivePlace = ko.observable(entity.ArrivePlace);
            self.ArrivePlace.subscribe(function (oldValue) {
                //todo
            }, self.ArrivePlace, "beforeChange");
            self.ArrivePlace.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ArrivePlace);

            //交通工具类型
            self.TrafficType = ko.observable(entity.TrafficType);
            self.TrafficType.subscribe(function (oldValue) {
                //todo
            }, self.TrafficType, "beforeChange");
            self.TrafficType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TrafficType);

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

        //差旅费报销冲销借款明细
        myModel.BusinesstravelRequestRepaymentLine = function (entity) {
            var self = this;

            self.Status = ko.observable(false);

            //不记录按钮状态的属性
            self._LastAmount = ko.observable(0);//剩余借款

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

            //冲销金额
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

            //借款总额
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

            //偿还金额
            self.RepaymentAmount = ko.observable(entity.RepaymentAmount);
            self.RepaymentAmount.subscribe(function (oldValue) {
                //todo
            }, self.RepaymentAmount, "beforeChange");
            self.RepaymentAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.RepaymentAmount);

            //剩余未还
            self.LastAmount = ko.observable(entity.LastAmount);
            self.LastAmount.subscribe(function (oldValue) {
                //todo
            }, self.LastAmount, "beforeChange");
            self.LastAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LastAmount);

            //借款日期
            self.BorrowDate = ko.observable(entity.BorrowDate);
            self.BorrowDate.subscribe(function (oldValue) {
                //todo
            }, self.BorrowDate, "beforeChange");
            self.BorrowDate.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BorrowDate);

            //借款单据编号
            self.BorrowRequestDocEntry = ko.observable(entity.BorrowRequestDocEntry);
            self.BorrowRequestDocEntry.subscribe(function (oldValue) {
                //todo
            }, self.BorrowRequestDocEntry, "beforeChange");
            self.BorrowRequestDocEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BorrowRequestDocEntry);

            //借款用途
            self.BorrowReason = ko.observable(entity.BorrowReason);
            self.BorrowReason.subscribe(function (oldValue) {
                //todo
            }, self.BorrowReason, "beforeChange");
            self.BorrowReason.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BorrowReason);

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

        //差旅费报销分摊指定明细
        myModel.BusinesstravelRequestDividingLine = function (entity) {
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

            //所属公司Id
            self.CompanyCode = ko.observable(entity.CompanyCode);
            self.CompanyCode.subscribe(function (oldValue) {
                //todo
            }, self.CompanyCode, "beforeChange");
            self.CompanyCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CompanyCode);

            //所属公司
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
            self.UserId = ko.observable(entity.UserId);
            self.UserId.subscribe(function (oldValue) {
                //todo
            }, self.UserId, "beforeChange");
            self.UserId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UserId);

            //分摊人名称
            self.UserName = ko.observable(entity.UserName);
            self.UserName.subscribe(function (oldValue) {
                //todo
            }, self.UserName, "beforeChange");
            self.UserName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.UserName);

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


        //差旅费申请
        myModel.BusinesstravelRequest = function (entity) {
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

            //出差事由
            self.Reasons = ko.observable(entity.Reasons);
            self.Reasons.subscribe(function (oldValue) {
                //todo
            }, self.Reasons, "beforeChange");
            self.Reasons.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Reasons);

            //出差天数
            self.Days = ko.observable(entity.Days);
            self.Days.subscribe(function (oldValue) {
                //todo
            }, self.Days, "beforeChange");
            self.Days.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Days);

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

            //标记审批中
            self._IsApproving = ko.observable(entity._IsApproving);
            self._IsApproving.subscribe(function (oldValue) {
                //todo
            }, self._IsApproving, "beforeChange");
            self._IsApproving.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self._IsApproving);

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

            //账号
            self.AccountNumber = ko.observable(entity.AccountNumber);
            self.AccountNumber.subscribe(function (oldValue) {
                //todo
            }, self.AccountNumber, "beforeChange");
            self.AccountNumber.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AccountNumber);

            //受理单位(银行)
            self.AcceptingUnit = ko.observable(entity.AcceptingUnit);
            self.AcceptingUnit.subscribe(function (oldValue) {
                //todo
            }, self.AcceptingUnit, "beforeChange");
            self.AcceptingUnit.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AcceptingUnit);

            //是否冲借款
            self.IsRepaymentBorrow = ko.observable(entity.IsRepaymentBorrow);
            self.IsRepaymentBorrow.subscribe(function (oldValue) {
                //todo
            }, self.IsRepaymentBorrow, "beforeChange");
            self.IsRepaymentBorrow.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsRepaymentBorrow);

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

            //部门编码
            self.OrganizationCode = ko.observable(entity.OrganizationCode);
            self.OrganizationCode.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationCode, "beforeChange");
            self.OrganizationCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationCode);

            //部门名称
            self.OrganizationName = ko.observable(entity.OrganizationName);
            self.OrganizationName.subscribe(function (oldValue) {
                //todo
            }, self.OrganizationName, "beforeChange");
            self.OrganizationName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OrganizationName);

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

            //出差补贴金额
            self.AllowanceAmount = ko.observable(entity.AllowanceAmount);
            self.AllowanceAmount.subscribe(function (oldValue) {
                //todo
            }, self.AllowanceAmount, "beforeChange");
            self.AllowanceAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AllowanceAmount);

            //冲销总额
            self.RepaymentAmount = ko.observable(entity.RepaymentAmount);
            self.RepaymentAmount.subscribe(function (oldValue) {
                //todo
            }, self.RepaymentAmount, "beforeChange");
            self.RepaymentAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.RepaymentAmount);

            //预借金额
            self.BorrowAmount = ko.observable(entity.BorrowAmount);
            self.BorrowAmount.subscribe(function (oldValue) {
                //todo
            }, self.BorrowAmount, "beforeChange");
            self.BorrowAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.BorrowAmount);

            //补领金额
            self.ReceiveAmount = ko.observable(entity.ReceiveAmount);
            self.ReceiveAmount.subscribe(function (oldValue) {
                //todo
            }, self.ReceiveAmount, "beforeChange");
            self.ReceiveAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReceiveAmount);

            //退还金额
            self.ReturnAmount = ko.observable(entity.ReturnAmount);
            self.ReturnAmount.subscribe(function (oldValue) {
                //todo
            }, self.ReturnAmount, "beforeChange");
            self.ReturnAmount.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ReturnAmount);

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

            //报销日期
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

            //原始单据编号
            self.OriginalDocEntry = ko.observable(entity.OriginalDocEntry);
            self.OriginalDocEntry.subscribe(function (oldValue) {
                //todo
            }, self.OriginalDocEntry, "beforeChange");
            self.OriginalDocEntry.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.OriginalDocEntry);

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

            //收款公司Id
            self.PayToCompanyId = ko.observable(entity.PayToCompanyId);
            self.PayToCompanyId.subscribe(function (oldValue) {
                //todo
            }, self.PayToCompanyId, "beforeChange");
            self.PayToCompanyId.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayToCompanyId);

            //收款公司
            self.PayToCompanyName = ko.observable(entity.PayToCompanyName);
            self.PayToCompanyName.subscribe(function (oldValue) {
                //todo
            }, self.PayToCompanyName, "beforeChange");
            self.PayToCompanyName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PayToCompanyName);

            //报销类型
            self.ItemType = ko.observable(entity.ItemType);
            self.ItemType.subscribe(function (oldValue) {
                //todo
            }, self.ItemType, "beforeChange");
            self.ItemType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ItemType);

            //分摊类型
            self.FenTanType = ko.observable(entity.FenTanType);
            self.FenTanType.subscribe(function (oldValue) {
                //todo
            }, self.FenTanType, "beforeChange");
            self.FenTanType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FenTanType);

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

            //所属部门
            self.InvDepartment = ko.observable(entity.InvDepartment);
            self.InvDepartment.subscribe(function (oldValue) {
                //todo
            }, self.InvDepartment, "beforeChange");
            self.InvDepartment.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.InvDepartment);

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

            //差旅费申请明细 - 集合
            self.BusinesstravelRequestLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.BusinesstravelRequestLines, myModel.BusinesstravelRequestLine));
            self.BusinesstravelRequestLines.subscribe(function (oldValue) {
                //todo
            }, self.BusinesstravelRequestLines, "beforeChange");
            self.BusinesstravelRequestLines.subscribe(function (newValue) {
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
            }, self.BusinesstravelRequestLines);

            //差旅费报销冲销借款明细 - 集合
            self.BusinesstravelRequestRepaymentLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.BusinesstravelRequestRepaymentLines, myModel.BusinesstravelRequestRepaymentLine));
            self.BusinesstravelRequestRepaymentLines.subscribe(function (oldValue) {
                //todo
            }, self.BusinesstravelRequestRepaymentLines, "beforeChange");
            self.BusinesstravelRequestRepaymentLines.subscribe(function (newValue) {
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
            }, self.BusinesstravelRequestRepaymentLines);

            //差旅费报销分摊指定明细 - 集合
            self.BusinesstravelRequestDividingLines = ko.observableArray(Common.Utilities.arrayModelmapping(entity.BusinesstravelRequestDividingLines, myModel.BusinesstravelRequestDividingLine));
            self.BusinesstravelRequestDividingLines.subscribe(function (oldValue) {
                //todo
            }, self.BusinesstravelRequestDividingLines, "beforeChange");
            self.BusinesstravelRequestDividingLines.subscribe(function (newValue) {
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
            }, self.BusinesstravelRequestDividingLines);

            /***************************************************************************/
        };

    }
    return entityModel;
});

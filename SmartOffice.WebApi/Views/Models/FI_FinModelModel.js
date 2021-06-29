/**************************************************************
    MagicBox自动生成
    "FI_FinModel" - 财务类型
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

        //财务类型-过账规则
        myModel.FI_FinModel_Posting = function (entity) {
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

            //摘要
            self.Abstract = ko.observable(entity.Abstract);
            self.Abstract.subscribe(function (oldValue) {
                //todo
            }, self.Abstract, "beforeChange");
            self.Abstract.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Abstract);

            //摘要取数公式
            self.AbstractForm = ko.observable(entity.AbstractForm);
            self.AbstractForm.subscribe(function (oldValue) {
                //todo
            }, self.AbstractForm, "beforeChange");
            self.AbstractForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AbstractForm);

            //摘要显示的样子
            self.AbstractView = ko.observable();
            if (self.Abstract() === 'f(x)' && !Common.Utilities.isEmpty(self.AbstractForm)) {
                self.AbstractView(self.AbstractForm());
            }
            else {
                self.AbstractView(self.Abstract());
            }

            self.AbstractView.subscribe(function (oldValue) {
                //todo
            }, self.AbstractView, "beforeChange");
            self.AbstractView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AbstractView);

            ////是否往来科目
            //self.CurrentAcco = ko.observable(entity.CurrentAcco);
            //self.CurrentAcco.subscribe(function (oldValue) {
            //    //todo
            //}, self.CurrentAcco, "beforeChange");
            //self.CurrentAcco.subscribe(function (newValue) {
            //    if (self.UIStatus() !== undefined) {
            //        if (self.UIStatus() === "Original") {
            //            self.UIStatus("Modify");
            //            self.Status(true);
            //            myModel.Status(true);
            //        }
            //    }
            //}, self.CurrentAcco);

            //科目代码
            self.ActCode = ko.observable(entity.ActCode);
            self.ActCode.subscribe(function (oldValue) {
                //todo
            }, self.ActCode, "beforeChange");
            self.ActCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ActName);

            //科目全名
            self.ActFullName = ko.observable(entity.ActFullName);

            //科目取数公式
            self.ActCodeForm = ko.observable(entity.ActCodeForm);
            self.ActCodeForm.subscribe(function (oldValue) {
                //todo
            }, self.ActCodeForm, "beforeChange");
            self.ActCodeForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ActCodeForm);

            //科目显示的样子
            self.ActView = ko.observable();
            if (self.ActCode() === 'f(x)' && !Common.Utilities.isEmpty(self.ActCodeForm)) {
                self.ActView(self.ActCodeForm());
            }
            else {
                self.ActView(self.ActFullName());
            }

            self.ActView.subscribe(function (oldValue) {
                //todo
            }, self.ActView, "beforeChange");
            self.ActView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ActView);

            //借贷方向
            self.DeCr = ko.observable(entity.DeCr);
            self.DeCr.subscribe(function (oldValue) {
                //todo
            }, self.DeCr, "beforeChange");
            self.DeCr.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DeCr);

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

            //金额取数公式
            self.AmountForm = ko.observable(entity.AmountForm);
            self.AmountForm.subscribe(function (oldValue) {
                //todo
            }, self.AmountForm, "beforeChange");
            self.AmountForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AmountForm);

            //金额显示的样子
            self.AmountView = ko.observable();
            if (self.Amount() === 'f(x)' && !Common.Utilities.isEmpty(self.AmountForm)) {
                self.AmountView(self.AmountForm());
            }
            else {
                self.AmountView(self.Amount());
            }

            self.AmountView.subscribe(function (oldValue) {
                //todo
            }, self.AmountView, "beforeChange");
            self.AmountView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AmountView);

            //科目币种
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

            //金额取数公式
            self.CurrencyForm = ko.observable(entity.CurrencyForm);
            self.CurrencyForm.subscribe(function (oldValue) {
                //todo
            }, self.CurrencyForm, "beforeChange");
            self.CurrencyForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CurrencyForm);

            //外币金额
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

            //外币金额取数公式
            self.FcMoneyFrom = ko.observable(entity.FcMoneyFrom);
            self.FcMoneyFrom.subscribe(function (oldValue) {
                //todo
            }, self.FcMoneyFrom, "beforeChange");
            self.FcMoneyFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.FcMoneyFrom);

            //汇率取数公式
            self.ExchRateFrom = ko.observable(entity.ExchRateFrom);
            self.ExchRateFrom.subscribe(function (oldValue) {
                //todo
            }, self.ExchRateFrom, "beforeChange");
            self.ExchRateFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ExchRateFrom);

            //数量
            self.Quantity = ko.observable(entity.Quantity);
            self.Quantity.subscribe(function (oldValue) {
                //todo
            }, self.Quantity, "beforeChange");
            self.Quantity.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Quantity);

            //数量取数公式
            self.QuantityFrom = ko.observable(entity.QuantityFrom);
            self.QuantityFrom.subscribe(function (oldValue) {
                //todo
            }, self.QuantityFrom, "beforeChange");
            self.QuantityFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.QuantityFrom);

            //客户代码
            self.Custom = ko.observable(entity.Custom);
            self.Custom.subscribe(function (oldValue) {
                //todo
            }, self.Custom, "beforeChange");
            self.Custom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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

            //客户代码公式
            self.CustomFrom = ko.observable(entity.CustomFrom);
            self.CustomFrom.subscribe(function (oldValue) {
                //todo
            }, self.CustomFrom, "beforeChange");
            self.CustomFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustomFrom);

            //客户显示的样子
            self.CustomView = ko.observable();
            if (self.Custom() === 'f(x)' && !Common.Utilities.isEmpty(self.CustomFrom)) {
                self.CustomView(self.CustomFrom());
            }
            else {
                self.CustomView(self.CustomName());
            }

            self.CustomView.subscribe(function (oldValue) {
                //todo
            }, self.CustomView, "beforeChange");
            self.CustomView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.CustomView);

            //供应商代码
            self.Vendor = ko.observable(entity.Vendor);
            self.Vendor.subscribe(function (oldValue) {
                //todo
            }, self.Vendor, "beforeChange");
            self.Vendor.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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

            //供应商代码公式
            self.VendorFrom = ko.observable(entity.VendorFrom);
            self.VendorFrom.subscribe(function (oldValue) {
                //todo
            }, self.VendorFrom, "beforeChange");
            self.VendorFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VendorFrom);

            //供应商显示的样子
            self.VendorView = ko.observable();
            if (self.Vendor() === 'f(x)' && !Common.Utilities.isEmpty(self.VendorFrom)) {
                self.VendorView(self.VendorFrom());
            }
            else {
                self.VendorView(self.VendorName());
            }

            self.VendorView.subscribe(function (oldValue) {
                //todo
            }, self.VendorView, "beforeChange");
            self.VendorView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.VendorView);

            //个人代码
            self.Indivi = ko.observable(entity.Indivi);
            self.Indivi.subscribe(function (oldValue) {
                //todo
            }, self.Indivi, "beforeChange");
            self.Indivi.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Indivi);

            //个人代码公式
            self.IndiviFrom = ko.observable(entity.IndiviFrom);
            self.IndiviFrom.subscribe(function (oldValue) {
                //todo
            }, self.IndiviFrom, "beforeChange");
            self.IndiviFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IndiviFrom);

            //部门代码
            self.DeptCode = ko.observable(entity.DeptCode);
            self.DeptCode.subscribe(function (oldValue) {
                //todo
            }, self.DeptCode, "beforeChange");
            self.DeptCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DeptCode);

            //部门代码公式
            self.DeptCodeFrom = ko.observable(entity.DeptCodeFrom);
            self.DeptCodeFrom.subscribe(function (oldValue) {
                //todo
            }, self.DeptCodeFrom, "beforeChange");
            self.DeptCodeFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.DeptCodeFrom);

            //辅助项代码
            self.PrjCode = ko.observable(entity.PrjCode);
            self.PrjCode.subscribe(function (oldValue) {
                //todo
            }, self.PrjCode, "beforeChange");
            self.PrjCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PrjCode);

            //辅助项代码公式
            self.PrjCodeFrom = ko.observable(entity.PrjCodeFrom);
            self.PrjCodeFrom.subscribe(function (oldValue) {
                //todo
            }, self.PrjCodeFrom, "beforeChange");
            self.PrjCodeFrom.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PrjCodeFrom);

            //辅助项显示的样子
            self.PrjView = ko.observable();
            if (self.PrjCode() === 'f(x)' && !Common.Utilities.isEmpty(self.PrjCodeFrom)) {
                self.PrjView(self.PrjCodeFrom());
            }
            else {
                self.PrjView(self.PrjCode());
            }

            self.PrjView.subscribe(function (oldValue) {
                //todo
            }, self.PrjView, "beforeChange");
            self.PrjView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PrjView);

            //行参考1
            self.LineRef1 = ko.observable(entity.LineRef1);
            self.LineRef1.subscribe(function (oldValue) {
                //todo
            }, self.LineRef1, "beforeChange");
            self.LineRef1.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineRef1);

            //行参考2
            self.LineRef2 = ko.observable(entity.LineRef2);
            self.LineRef2.subscribe(function (oldValue) {
                //todo
            }, self.LineRef2, "beforeChange");
            self.LineRef2.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineRef2);

            //行参考3
            self.LineRef3 = ko.observable(entity.LineRef3);
            self.LineRef3.subscribe(function (oldValue) {
                //todo
            }, self.LineRef3, "beforeChange");
            self.LineRef3.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineRef3);

            //行参考4
            self.LineRef4 = ko.observable(entity.LineRef4);
            self.LineRef4.subscribe(function (oldValue) {
                //todo
            }, self.LineRef4, "beforeChange");
            self.LineRef4.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.LineRef4);

            //行参考5
            self.LineRef5 = ko.observable(entity.LineRef5);
            self.LineRef5.subscribe(function (oldValue) {
                //todo
            }, self.LineRef5, "beforeChange");
            self.LineRef5.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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

            /***************************************************************************/

            /***************************************************************************/
        };


        //财务类型
        myModel.FI_FinModel = function (entity) {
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

            //原单据类型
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

            //模板名称
            self.TempName = ko.observable(entity.TempName);
            self.TempName.subscribe(function (oldValue) {
                //todo
            }, self.TempName, "beforeChange");
            self.TempName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TempName);

            //模板分组
            self.TempGroup = ko.observable(entity.TempGroup);
            self.TempGroup.subscribe(function (oldValue) {
                //todo
            }, self.TempGroup, "beforeChange");
            self.TempGroup.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.TempGroup);

            //凭证类型
            self.JeType = ko.observable(entity.JeType);
            self.JeType.subscribe(function (oldValue) {
                //todo
            }, self.JeType, "beforeChange");
            self.JeType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JeTypeName);

            //凭证扩展分类
            self.JeExtType = ko.observable(entity.JeExtType);
            self.JeExtType.subscribe(function (oldValue) {
                //todo
            }, self.JeExtType, "beforeChange");
            self.JeExtType.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JeExtType);

            //入账期依据
            self.PostingBy = ko.observable(entity.PostingBy);
            self.PostingBy.subscribe(function (oldValue) {
                //todo
            }, self.PostingBy, "beforeChange");
            self.PostingBy.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PostingBy);

            //入账期依据名称
            self.PostingByName = ko.observable(entity.PostingByName);
            self.PostingByName.subscribe(function (oldValue) {
                //todo
            }, self.PostingByName, "beforeChange");
            self.PostingByName.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.PostingByName);

            //摘要
            self.Abstract = ko.observable(entity.Abstract);
            self.Abstract.subscribe(function (oldValue) {
                //todo
            }, self.Abstract, "beforeChange");
            self.Abstract.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Abstract);

            //摘要取数公式
            self.AbstractForm = ko.observable(entity.AbstractForm);
            self.AbstractForm.subscribe(function (oldValue) {
                //todo
            }, self.AbstractForm, "beforeChange");
            self.AbstractForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AbstractForm);

            //摘要显示的样子
            self.AbstractView = ko.observable();
            if (self.Abstract() === 'f(x)' && !Common.Utilities.isEmpty(self.AbstractForm)) {
                self.AbstractView(self.AbstractForm());
            }
            else {
                self.AbstractView(self.Abstract());
            }

            self.AbstractView.subscribe(function (oldValue) {
                //todo
            }, self.AbstractView, "beforeChange");
            self.AbstractView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.AbstractView);

            //附件数
            self.JeBills = ko.observable(entity.JeBills);
            self.JeBills.subscribe(function (oldValue) {
                //todo
            }, self.JeBills, "beforeChange");
            self.JeBills.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JeBills);

            //附件数取数公式
            self.JeBillsForm = ko.observable(entity.JeBillsForm);
            self.JeBillsForm.subscribe(function (oldValue) {
                //todo
            }, self.JeBillsForm, "beforeChange");
            self.JeBillsForm.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JeBillsForm);

            //附件数显示的
            self.JeBillsView = ko.observable();
            if (self.JeBills() === 'f(x)' && !Common.Utilities.isEmpty(self.JeBillsForm)) {
                self.JeBillsView(self.JeBillsForm());
            }
            else {
                self.JeBillsView(self.JeBills());
            }

            self.JeBillsView.subscribe(function (oldValue) {
                //todo
            }, self.JeBillsView, "beforeChange");
            self.JeBillsView.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.JeBillsView);

            //科目编码
            self.ActCode = ko.observable(entity.ActCode);
            self.ActCode.subscribe(function (oldValue) {
                //todo
            }, self.ActCode, "beforeChange");
            self.ActCode.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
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
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.ActName);

            //科目全名
            self.ActFullName = ko.observable(entity.ActFullName);

            //参考1
            self.Ref1 = ko.observable(entity.Ref1);
            self.Ref1.subscribe(function (oldValue) {
                //todo
            }, self.Ref1, "beforeChange");
            self.Ref1.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Ref1);

            //参考2
            self.Ref2 = ko.observable(entity.Ref2);
            self.Ref2.subscribe(function (oldValue) {
                //todo
            }, self.Ref2, "beforeChange");
            self.Ref2.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Ref2);

            //参考3
            self.Ref3 = ko.observable(entity.Ref3);
            self.Ref3.subscribe(function (oldValue) {
                //todo
            }, self.Ref3, "beforeChange");
            self.Ref3.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.Ref3);

            //是否薪酬费用
            self.IsSalary = ko.observable(entity.IsSalary);
            self.IsSalary.subscribe(function (oldValue) {
                //todo
            }, self.IsSalary, "beforeChange");
            self.IsSalary.subscribe(function (newValue) {
                if (self.UIStatus() !== undefined) {
                    if (self.UIStatus() === "Original") {
                        self.UIStatus("Modify");
                        self.Status(true);
                        myModel.Status(true);
                    }
                }
            }, self.IsSalary);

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

            //财务类型-过账规则 - 集合
            self.FI_FinModel_Postings = ko.observableArray(Common.Utilities.arrayModelmapping(entity.FI_FinModel_Postings, myModel.FI_FinModel_Posting));
            self.FI_FinModel_Postings.subscribe(function (oldValue) {
                //todo
            }, self.FI_FinModel_Postings, "beforeChange");
            self.FI_FinModel_Postings.subscribe(function (newValue) {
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
            }, self.FI_FinModel_Postings);

            /***************************************************************************/
        };

    }
    return entityModel;
});

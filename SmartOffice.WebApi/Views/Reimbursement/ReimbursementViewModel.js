require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementModel: "Views/Models/ReimbursementModel",
        JournalEntryViewModel: "Views/JournalEntry/JournalEntryViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'ReimbursementModel', 'JournalEntryViewModel', 'FI_JournalEntry_ViewViewModel'],
    function (Enumerator, ReimbursementModel, JournalEntryViewModel, FI_JournalEntry_ViewViewModel) {
        var ReimbursementViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //判断明细固定资产是否为空
            self.IsNullAssetCode = ko.observable(false);

            //收款核销
            self.Reimbursement = new myModel.Reimbursement({});

            //列表1【报销明细】
            self.ReimbursementLineGridView = new MagicBox.GridView();
            //列表2【冲销明细】
            self.ReimbursementLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.ReimbursementLineGridView3 = new MagicBox.GridView();
            //列表4【冲预付款子表】
            self.ReimbursementLineGridView4 = new MagicBox.GridView();
            //列表5【冲收款子表】
            self.ReimbursementLineGridView5 = new MagicBox.GridView();
            //列表【文件管理】
            self.ReimbursementLineGridView6 = new MagicBox.GridView();
            //列表7【冲应付明细】
            self.ReimbursementLineGridView7 = new MagicBox.GridView();
            //列表8【冲预收明细】
            self.ReimbursementLineGridView8 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);
            //预付款余额
            self.prepayBalance = ko.observable(0);
            //收款余额
            self.collectBalance = ko.observable(0);
            //应付款余额
            self.accountsPayableBalance = ko.observable(0);
            //预收余额
            self.advanceReceiveBalance = ko.observable(0);

            self.isWaitInvoiceUploadFlag = ko.observable(false);

            //合计计算
            self.sum = {
                //分摊明细数量
                qtyTotal: ko.observable(0),
                //分摊明细金额
                amountTotal: ko.observable(0),
                //费用明细金额
                costAmountTotal: ko.observable(0),
                //不含税金额
                AmountBeforeVatTotal: ko.observable(0),
                //税额
                AmountVatTotal: ko.observable(0),
                //费用明细单据张数
                costQtyTotal: ko.observable(0),
                //冲销明细
                writeOffBorrowTotal: ko.observable(0),
                //还款金额
                writeOffAmountTotal: ko.observable(0),
                //冲销明细
                writeOffPrepayment: ko.observable(0),
                writeOffPrepaymentTotal: ko.observable(0),
                //冲销明细---收款
                writeOffCollection: ko.observable(0),
                writeOffCollectionTotal: ko.observable(0),
                //冲应付明细---应付款
                writeOffAccountsPayable: ko.observable(0),
                writeOffAccountsPayableTotal: ko.observable(0),
                //冲销明细--预收款
                writeOffAdvanceReceive: ko.observable(0),
                writeOffAdvanceReceiveTotal: ko.observable(0),
            }

            //分摊行合计
            self.lineTotal = ko.observable("");
            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView1 初始化【报销明细】
                        self.ReimbursementLineGridView.initializer({
                            objectName: "ReimbursementLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementLine,
                            models: self.Reimbursement.ReimbursementLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.ReimbursementLineGridView2.initializer({
                            objectName: "ReimbursementLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.ReimbursementRepaymentLine,
                            models: self.Reimbursement.ReimbursementRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.ReimbursementLineGridView3.initializer({
                            objectName: "ReimbursementLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.ReimbursementDividingLine,
                            models: self.Reimbursement.ReimbursementDividingLines,
                        });

                        //gridView4 初始化【冲预付款】
                        self.ReimbursementLineGridView4.initializer({
                            objectName: "ReimbursementLineGridView4",
                            tableId: self.modelId + "-gridview4",
                            isNavigator: false,
                            model: myModel.ReimbursementPrepaymentLine,
                            models: self.Reimbursement.ReimbursementPrepaymentLines,
                        });

                        //gridView5 初始化【冲收款】
                        self.ReimbursementLineGridView5.initializer({
                            objectName: "ReimbursementLineGridView5",
                            tableId: self.modelId + "-gridview5",
                            isNavigator: false,
                            model: myModel.ReimbursementCollectionLine,
                            models: self.Reimbursement.ReimbursementCollectionLines,
                        });

                        //gridView6 初始化【文件管理】
                        self.ReimbursementLineGridView6.initializer({
                            objectName: "ReimbursementLineGridView6",
                            tableId: self.modelId + "-gridview6",
                            isNavigator: false,
                            model: myModel.ReimbursementAttLine,
                            models: self.Reimbursement.ReimbursementAttLines,
                        });

                        //gridView7 初始化【冲应付明细】
                        self.ReimbursementLineGridView7.initializer({
                            objectName: "ReimbursementLineGridView7",
                            tableId: self.modelId + "-gridview7",
                            isNavigator: false,
                            model: myModel.ReimbursementAccountsPayableLine,
                            models: self.Reimbursement.ReimbursementAccountsPayableLines,
                        });
                        //gridView8 初始化【冲预收明细】
                        self.ReimbursementLineGridView8.initializer({
                            objectName: "ReimbursementLineGridView8",
                            tableId: self.modelId + "-gridview8",
                            isNavigator: false,
                            model: myModel.ReimbursementAdvanceReceiveLine,
                            models: self.Reimbursement.ReimbursementAdvanceReceiveLines,
                        });

                    }

                    /*-------------------------------------------------------------*/

                    //初始化数据
                    dataloading();


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ReimbursementLineGridView.loading();
                        var State2 = self.ReimbursementLineGridView2.loading();
                        var State3 = self.ReimbursementLineGridView3.loading();
                        var State4 = self.ReimbursementLineGridView4.loading();
                        var State5 = self.ReimbursementLineGridView5.loading();
                        var State6 = self.ReimbursementLineGridView6.loading();
                        var State7 = self.ReimbursementLineGridView7.loading();
                        var State8 = self.ReimbursementLineGridView8.loading();

                        if (flagData() === true && State === false && State2 === false && State3 === false
                            && State4 === false && State5 === false && State6 === false && State7 === false && State8 === false) {
                            if (self.Reimbursement.Canceled() === "Yes"//单据已取消
                                || self.Reimbursement.DocStatus() === "Close"//单据已关闭
                                || self.Reimbursement.IsJE() === 'Yes' //已记账
                                || self.Reimbursement.IsPayment() === 'Yes'
                                || self.Reimbursement.Amount() !== self.Reimbursement.OpenReimbursementAmount()
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager" || app.user.userId() === '28' //谷总可见
                                || (self.Reimbursement.CreatorId() !== undefined && self.Reimbursement.CreatorId().toString() === app.user.userId())) {
                                self.isDividing(true);
                            } else {
                                self.isDividing(false);
                            }

                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    {
                        //总计金额
                        ko.computed(function () {
                            console.log("line computed");

                            self.sum.qtyTotal(0)
                            self.sum.amountTotal(0);
                            self.sum.costAmountTotal(0);
                            self.sum.AmountBeforeVatTotal(0);
                            self.sum.AmountVatTotal(0);
                            self.sum.costQtyTotal(0);
                            self.sum.writeOffBorrowTotal(0);
                            self.sum.writeOffAmountTotal(0);
                            self.sum.writeOffPrepayment(0);
                            self.sum.writeOffPrepaymentTotal(0);
                            self.sum.writeOffCollection(0);
                            self.sum.writeOffCollectionTotal(0);

                            self.sum.writeOffAccountsPayable(0);
                            self.sum.writeOffAccountsPayableTotal(0);
                            self.sum.writeOffAdvanceReceive(0);
                            self.sum.writeOffAdvanceReceiveTotal(0);

                            //费用明细
                            for (var i in self.Reimbursement.ReimbursementLines()) {
                                var line = self.Reimbursement.ReimbursementLines()[i];
                                console.log("line computed ReimbursementLine");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    self.sum.AmountBeforeVatTotal((self.sum.AmountBeforeVatTotal() + Common.Convert.ToDouble(line.AmountBeforeVat())).Digits2());
                                    self.sum.AmountVatTotal((self.sum.AmountVatTotal() + Common.Convert.ToDouble(line.AmountVat())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                }
                                //如果税率和金额不为空，计算不含税金额和税额
                                if (!Common.Utilities.isEmpty(line.Amount()) && !Common.Utilities.isEmpty(line.VatRate())) {
                                    line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                    line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
                                }
                                if (Common.Utilities.isEmpty(line.AssetCode()) && !Common.Utilities.isEmpty(line.AssetName())) {
                                    self.IsNullAssetCode(true);
                                }
                            }

                            //分摊明细
                            for (var i in self.Reimbursement.ReimbursementDividingLines()) {
                                var line = self.Reimbursement.ReimbursementDividingLines()[i];
                                console.log("line computed ReimbursementDividingLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            //行合计
                            self.lineTotal("");
                            self.lineTotal("行合计：" + self.sum.qtyTotal());

                            //冲销明细
                            for (var i in self.Reimbursement.ReimbursementRepaymentLines()) {
                                var line = self.Reimbursement.ReimbursementRepaymentLines()[i];
                                console.log("line computed ReimbursementRepaymentLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffBorrowTotal((self.sum.writeOffBorrowTotal() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAmountTotal((self.sum.writeOffAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲预付款
                            for (var i in self.Reimbursement.ReimbursementPrepaymentLines()) {
                                var line = self.Reimbursement.ReimbursementPrepaymentLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffPrepayment((self.sum.writeOffPrepayment() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffPrepaymentTotal((self.sum.writeOffPrepaymentTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲收款
                            for (var j in self.Reimbursement.ReimbursementCollectionLines()) {
                                var item = self.Reimbursement.ReimbursementCollectionLines()[j];
                                if (item.UIStatus() !== "Delete") {
                                    self.sum.writeOffCollection((self.sum.writeOffCollection() + Common.Convert.ToDouble(item.TotalAmount())).Digits2());
                                    self.sum.writeOffCollectionTotal((self.sum.writeOffCollectionTotal() + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            }

                            //冲应付明细
                            for (var i in self.Reimbursement.ReimbursementAccountsPayableLines()) {
                                var line = self.Reimbursement.ReimbursementAccountsPayableLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAccountsPayable((self.sum.writeOffAccountsPayable() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAccountsPayableTotal((self.sum.writeOffAccountsPayableTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            //冲预收款
                            for (var j in self.Reimbursement.ReimbursementAdvanceReceiveLines()) {
                                var item = self.Reimbursement.ReimbursementAdvanceReceiveLines()[j];
                                if (item.UIStatus() !== "Delete") {
                                    self.sum.writeOffAdvanceReceive((self.sum.writeOffAdvanceReceive() + Common.Convert.ToDouble(item.TotalAmount())).Digits2());
                                    self.sum.writeOffAdvanceReceiveTotal((self.sum.writeOffAdvanceReceiveTotal() + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            }

                            //if (self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() === 'NoNeedPay') {
                            //    app.message("需要支付的金额不为零，不能选择无需支付");
                            //    self.Reimbursement.PaymentType("");
                            //}

                            //记录状态
                            var uiStatus = self.Reimbursement.UIStatus();
                            var status = self.Reimbursement.Status();

                            console.log(self.Reimbursement.UIStatus());

                            self.Reimbursement.ReimbursementAmount(self.sum.costAmountTotal());
                            self.Reimbursement.WriteOffAmount((self.sum.writeOffAmountTotal() + self.sum.writeOffPrepaymentTotal()).Digits2());
                            self.Reimbursement.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() - self.sum.writeOffPrepaymentTotal()).Digits2());

                            //回写状态
                            self.Reimbursement.UIStatus(uiStatus);
                            self.Reimbursement.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/

                    //监听
                    {
                        self.Reimbursement.ShareType.subscribe(function (newValue) {
                            if (flagData()) {
                                self.changeShareType();
                            }
                        }, self.Reimbursement.ShareType);
                    }

                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/Reimbursement/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Reimbursement, response.data[0], self.Reimbursement);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ReimbursementClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementClose(args);
                }
            };


            //事件处理
            {
                //锁单
                self.PaymentEvent = function () {
                    
                    app.message("是否确定已付款？", "YesNo", function (result) {
                        if (result) {
                            self.Reimbursement.IsPayment("Yes");
                            self.Reimbursement.UpdatorId(app.user.userId());
                            self.Reimbursement.UpdateDate(new Date().format("yyyy-MM-dd"));
                            self.Reimbursement.UIStatus("Modify");
                            self.Reimbursement.OpenReimbursementAmount(self.Reimbursement.Amount());
                            Common.Utilities.ajax("api/Reimbursement/Save", ko.toJSON(self.Reimbursement),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {

                                        dataloading(response.data.DocEntry);
                                        toastr.success('保存成功!');
                                        app.loading(false);
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    app.message(e);
                                }
                            );
                        } else {
                            toastr.error("付款失败");
                        }
                    });
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reimbursement.Canceled("Yes");
                                self.Reimbursement.FinalState("Finish");
                                self.Reimbursement.UpdatorId(app.user.userId());
                                self.Reimbursement.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Reimbursement.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //完结事件(完结处理)
                self.finalEvent = function () {
                    //报销单如果是“无需支付”的，点“完结”的时候增加一个提示“此报销单尚未记账，完结后将无法记账”
                    if (self.Reimbursement.PayType() == "NoPayment" && self.Reimbursement.IsJE()==="No") {
                        app.message("此报销单尚未记账，完结后将无法记账，是否继续完结？", "YesNo", function (result) {
                            if (result) {
                                final();
                            }
                        });
                    }
                    else {
                        final();
                    }
                };
                var final = function () {
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.Reimbursement.VoucherNo()) && self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Reimbursement.PayDate())) {
                                    self.Reimbursement.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.Reimbursement.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.Reimbursement.ReimbursementType())) {
                                    app.message("请选择报销类型");
                                    return false;
                                }
                                if (self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.Reimbursement.PayType())) {
                                        app.message("请选择支付方式");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.Reimbursement.CostTypeCode())) {
                                    app.message("请选择费用类型");
                                    return false;
                                }

                                if (self.Reimbursement.CostTypeType() === "Car") {
                                    if (Common.Utilities.isEmpty(self.Reimbursement.VehicleCode())) {
                                        app.message("请选择费用车辆");
                                        return false;
                                    }
                                }
                                if (self.Reimbursement.CostTypeType() === 'Salary' || self.Reimbursement.CostTypeType() === 'A') {
                                    if (Common.Utilities.isEmpty(self.Reimbursement.InvDate())) {
                                        app.message("请选择月份");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.Reimbursement.InvCompanyId())) {
                                    app.message("请选择所属分公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Reimbursement.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                //if (self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() === 'NoNeedPay') {
                                //    app.message("需要支付的金额不为零，不能选择无需支付");
                                //    self.Reimbursement.PaymentType("");
                                //    return false;
                                //}
                                app.loading(true);
                                self.Reimbursement.Canceled("No");
                                self.Reimbursement.Closed("Yes");
                                self.Reimbursement.DocStatus("Close");
                                self.Reimbursement.FinalState("Finish");
                                self.Reimbursement.UIStatus("Modify");
                                self.Reimbursement.UpdatorId(app.user.userId());
                                self.Reimbursement.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }
                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //保存前验证
                        {
                            if (Common.Utilities.isEmpty(self.Reimbursement.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.Reimbursement.Amount() > 0 && self.Reimbursement.PaymentType() !== 'NoNeedPay') {
                                if (Common.Utilities.isEmpty(self.Reimbursement.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.Reimbursement.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }

                            if (self.Reimbursement.CostTypeType() === "Car") {
                                if (Common.Utilities.isEmpty(self.Reimbursement.VehicleCode())) {
                                    app.message("请选择费用车辆");
                                    return false;
                                }
                            }
                            if (self.Reimbursement.CostTypeType() === 'Salary' || self.Reimbursement.CostTypeType() === 'A') {
                                if (Common.Utilities.isEmpty(self.Reimbursement.InvDate())) {
                                    app.message("请选择月份");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.Reimbursement.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Reimbursement.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }

                            if (self.Reimbursement.ReimbursementLines().length <= 0) {
                                app.message("请添加报销明细");
                                return false;
                            }
                            //验证如果报销类型是固定资产，报销明细只允许录入一条
                            //if (self.Reimbursement.CostTypeCode() === 'GDZC' || self.Reimbursement.CostTypeCode() === 'GDZCTX1' ||
                            //    self.Reimbursement.CostTypeCode() === 'GDZCTX2' || self.Reimbursement.CostTypeCode() === 'GDZCTX3') {
                            //    if (self.Reimbursement.ReimbursementLines().length > 1) {
                            //        app.message("费用类型为固定资产，报销明细只允许录入一条！");
                            //        return false;
                            //    }
                            //}
                            //if (self.Reimbursement.ReimbursementType() === "Share") {
                            //    if (self.Reimbursement.ReimbursementDividingLines().length <= 0) {
                            //        app.message("请添加分摊明细");
                            //        return false;
                            //    }
                            //}
                            if (self.Reimbursement.IsRepaymentBorrow() === "Yes") {
                                if (self.Reimbursement.ReimbursementRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }
                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.Reimbursement.ReimbursementLines(), function (index, data) {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.VatName())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择发票类型");
                                    isNull = true;
                                    return false;
                                }
                                //验证如果报销类型是固定资产，报销明细必须录入固定资产名称
                                if (self.Reimbursement.CostTypeCode() === 'GDZC' || self.Reimbursement.CostTypeCode() === 'GDZCTX1' ||
                                    self.Reimbursement.CostTypeCode() === 'GDZCTX2' || self.Reimbursement.CostTypeCode() === 'GDZCTX3') {
                                    if (Common.Utilities.isEmpty(data.AssetName())) {
                                        app.message("费用明细,第" + (index + 1) + "行，请录入固定资产名称");
                                        isNull = true;
                                        return false;
                                    }
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-冲销明细
                        {
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementRepaymentLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲销明细,第" + (index + 1) + "行，请选择借款单据");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("冲销明细,第" + (index + 1) + "行，请输入冲销金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-分摊明细
                        {
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementDividingLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.EmployeeId())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请选择分摊人员");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("分摊明细,第" + (index + 1) + "行，请输入分摊金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //分摊总金额是否等于报销总金额
                        if ((self.Reimbursement.ReimbursementAmount() - self.Reimbursement.WriteOffAmount()).Digits2() !== self.Reimbursement.Amount().Digits2()) {
                            app.message("报销金额 - 冲销金额 ！= 需支付金额");
                            return false;
                        }
                        //验证明细表格是否有其他（费用名称）
                        {
                            var ReimbursementType = "";
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementLines(), function (item, index) {
                                if (index === 0) {
                                    ReimbursementType = item.ReimbursementTypeCode();
                                }
                                if (ReimbursementType !== item.ReimbursementTypeCode()) {
                                    app.message("费用明细不允许选择多种费用名称");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }

                        self.Reimbursement.OpenReimbursementAmount(self.Reimbursement.Amount());

                        self.DoSave(callback);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function (callback) {

                    //子对象删除行处理
                    DeleteDataList3.forEach(function (line) {
                        self.Reimbursement.ReimbursementDividingLines().push(line);
                    });
                    DeleteDataList6.forEach(function (line) {
                        self.Reimbursement.ReimbursementAttLines().push(line);
                    });


                    Common.Utilities.ajax("api/Reimbursement/Save", ko.toJSON(self.Reimbursement),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                console.log("保存");
                                dataloading(response.data.DocEntry);
                                if (callback) {
                                    callback();
                                }
                                if (options.Method === "Search") {
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                app.loading(false);
                            }
                            else {
                                app.message(response.data);
                            }
                        },
                        //执行错误
                        function (e) {
                            app.message(e);
                        }
                    );

                }

                //凭单备注，其他提示单独保存
                self.Save = function () {
                    self.Reimbursement.UIStatus("Modify");
                    self.Reimbursement.UpdatorId(app.user.userId());
                    self.Reimbursement.UpdateDate(new Date().format("yyyy-MM-dd"));
                    Common.Utilities.ajax("api/Reimbursement/SaveRemarks", ko.toJSON(self.Reimbursement),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {
                                console.log("保存");
                                dataloading(response.data.DocEntry);
                                if (options.Method === "Search") {
                                    if (options.callback) {
                                        options.callback();
                                    }
                                }
                                else {
                                    options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                app.loading(false);
                            }
                            else {
                                app.message(response.data);
                            }
                        },
                        //执行错误
                        function (e) {
                            app.message(e);
                        }
                    );

                }

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Reimbursement.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Reimbursement.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview(冲销明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList4 = [];

                    //添加行
                    self.newLineEvent4 = function () {
                        try {
                            var InvCompanyId = self.Reimbursement.InvCompanyId();
                            var BPCode = self.Reimbursement.BPCode();
                            var conds = [
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" },
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: BPCode, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/PePrePayment/GetOpenPrepayList",
                                isSingle: false,
                                title: "未清的预付款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "预付款单号", width: 100 },
                                        { name: "CreateDate", description: "付款日期", width: 80 },
                                        { name: "Amount", description: "预付款金额", width: 100 },
                                        { name: "OpenCollAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "付款用途", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.CreateDate = ko.observable(entity.CreateDate);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenCollAmount = ko.observable(entity.OpenCollAmount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        console.log(selectedData);
                                        var amount = 0;
                                        if (self.Reimbursement.ReimbursementAmount() <= selectedData.OpenCollAmount && self.Reimbursement.ReimbursementPrepaymentLines().length === 0) {
                                            amount = self.Reimbursement.ReimbursementAmount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() > selectedData.OpenCollAmount) {
                                                amount = selectedData.OpenCollAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() <= selectedData.OpenCollAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementLineGridView4.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementPrepaymentLines().concat(DeleteDataList4)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementPrepaymentLines().concat(DeleteDataList4)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenCollAmount,
                                            Amount: amount,
                                            PrepaymentDate: selectedData.CreateDate,
                                            PrepaymentReason: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次还款金额不能大于未还的金额");
                                                    line.Amount(line.AmountOldValue);
                                                    return false;
                                                }
                                                console.log(newValue);
                                                return true;
                                            }
                                        });
                                    });
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.InvCompanyId(null);
                                    //    line.InvCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);

                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent4 = function () {
                        try {
                            var line = self.ReimbursementLineGridView4.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList4.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView4.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(冲销明细)添加行删除行处理---收款
                {
                    //被删除行的集合
                    var DeleteDataList5 = [];

                    //添加行
                    self.newLineEvent5 = function () {
                        try {
                            var InvCompanyId = self.Reimbursement.InvCompanyId();
                            var conds = [
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" }
                            ];
                            var args = {
                                url: "api/Collection/GetOpenCollectList",
                                isSingle: false,
                                title: "未清的收款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "收款单号", width: 100 },
                                        { name: "CreateDate", description: "收款日期", width: 80 },
                                        { name: "Amount", description: "收款金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "收款备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.CreateDate = ko.observable(entity.CreateDate);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        var amount = 0;
                                        if (self.Reimbursement.Amount() <= selectedData.OpenAmount && self.Reimbursement.ReimbursementCollectionLines().length === 0) {
                                            amount = self.ReimbursementRequest.Amount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() > selectedData.OpenAmount) {
                                                amount = selectedData.OpenAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() <= selectedData.OpenAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementLineGridView5.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementCollectionLines().concat(DeleteDataList5)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementCollectionLines().concat(DeleteDataList5)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: amount,
                                            CollectionDate: selectedData.CreateDate,
                                            CollectionReason: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次冲收款金额不能大于未清的金额");
                                                    line.Amount(line.AmountOldValue);
                                                    return false;
                                                }
                                                console.log(newValue);
                                                return true;
                                            }
                                        });
                                    });
                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    //    line.InvCompanyId(null);
                                    //    line.InvCompanyName(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);

                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent5 = function () {
                        try {
                            var line = self.ReimbursementLineGridView5.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList5.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView5.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(分摊明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList3 = [];

                    //添加行
                    self.newLineEvent3 = function () {
                        try {
                            self.ReimbursementLineGridView3.addRow({
                                DocEntry: self.Reimbursement.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                InvCompanyCode: app.user.company(),
                                InvCompanyName: app.user.companyname(),
                                Count: 1,
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent3 = function () {
                        try {
                            var line = self.ReimbursementLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            if (value !== "Share") {
                                self.Reimbursement.ShareType("");
                                DeleteDataList3 = [];
                                self.Reimbursement.ReimbursementDividingLines().forEach(function (reimbursementDividing) {
                                    //var reimbursementDividing = self.Reimbursement.ReimbursementDividingLines()[a];
                                    if (reimbursementDividing.UIStatus() !== "New") {
                                        reimbursementDividing.UIStatus("Delete");
                                        DeleteDataList3.push(reimbursementDividing);
                                        self.Reimbursement.UIStatus("Modify");
                                    } 
                                });
                                self.Reimbursement.ReimbursementDividingLines([]);
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //分摊类型为全员分摊
                    self.changeShareType = function () {
                        if (!flagData()) {
                            return;
                        }
                        //这个方法是 分摊类型值发生改变的时候 调用的，首先 如果 分摊类型 改变为 全员分摊，获取所有人员进行分摊
                        if (self.Reimbursement.ShareType() === "All") {
                            self.Reimbursement.InvOrganizationCode("seajet");
                            self.Reimbursement.InvOrganizationName("总公司");
                            self.AddApportionment('seajet');

                            //self.IOOrderDisable(false);

                        } else {
                            self.Reimbursement.InvOrganizationCode(null);
                            self.Reimbursement.InvOrganizationName(null);
                            //self.IOOrderDisable(true);
                            //如果 分摊类型 改变为 指定分摊，不管是从空变为指定，还是全员变为指定，清空分摊行表都是没有问题的，所以打开注释    --李枫
                            self.Reimbursement.ReimbursementDividingLines([]);
                        }
                    }

                    //获取所有人员
                    self.AddApportionment = function (value) {
                        {
                            Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(value),
                                function (res) {
                                    if (res.length > 0) {
                                        var conds = eachOrganization(res);
                                        if (conds.length > 0) {
                                            conds[3]["BracketOpenNum"] = 1;
                                            conds[conds.length - 1]["BracketCloseNum"] = 1;
                                        }

                                        //获取组织下的人员
                                        {
                                            var criteria = {
                                                type: "Search",
                                                Parameter: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: conds
                                                }
                                            };

                                            Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria),
                                                function (res) {
                                                    if (res.RecordCount > 0) {
                                                        var avgAmount = (self.Reimbursement.ReimbursementAmount() / res.RecordCount).Digits2();
                                                        var sumAvgAmount = 0.0;
                                                        //自动添加行
                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                            if (res.RecordCount === (index + 1)) {
                                                                avgAmount = (self.Reimbursement.ReimbursementAmount() - sumAvgAmount).Digits2();
                                                            }
                                                            self.ReimbursementLineGridView3.addRow({
                                                                DocEntry: self.Reimbursement.DocEntry(),
                                                                LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                                                //InvCompanyCode: item.CompanyId,
                                                                //InvCompanyName: item.CompanyName,
                                                                InvOrganizationCode: item.OrganizationCode,
                                                                InvOrganizationName: item.OrganizationName,
                                                                EmployeeId: item.EmployeeId,
                                                                EmployeeName: item.EmployeeName,
                                                                Count: 1,
                                                                Amount: avgAmount,
                                                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                UIStatus: "New"
                                                            });
                                                            sumAvgAmount += avgAmount;
                                                        });

                                                        app.loading(false);
                                                    }
                                                    else {
                                                        toastr.warning('部门下员工数据不存在!');
                                                        app.loading(false);
                                                    }
                                                },
                                                function (err) {
                                                    app.message(err);
                                                });
                                        }


                                    }
                                },
                                function (err) {
                                    app.message(err);
                                });
                        }
                    }

                    //打开订单详情模块---借款
                    self.showBorrow = function (value) {
                        try {
                            app.loading(true);
                            value.DocEntry
                            var args = {
                                app: app,
                                Method: "Base",
                                BusinessObjectName: "Borrow",
                                BusinessObjectType: requirejs('BorrowViewModel'),
                                html: "Views/Borrow/Borrow.html",
                                Models: self.BorrowList,
                                baseObject: value,
                                BaseForm: 'Borrow',
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //打开订单详情模块---预付款
                    self.showPepre = function (value) {
                        try {
                            app.loading(true);
                            var args = {
                                app: app,
                                Method: "Base",
                                BusinessObjectName: "PePrePayment",
                                BusinessObjectType: requirejs('PePrePaymentViewModel'),
                                html: "Views/PePrePayment/PePrePayment.html",
                                Models: self.PePrePaymentist,
                                baseObject: value,
                                BaseForm: 'PePrePayment',
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //打开订单详情模块---收款
                    self.showCollect = function (value) {
                        console.log(value);
                        try {
                            app.loading(true);
                            var args = {
                                app: app,
                                Method: "Base",
                                BusinessObjectName: "Collection",
                                BusinessObjectType: requirejs('CollectionViewModel'),
                                html: "Views/Collection/Collection.html",
                                Models: self.CollectionList,
                                baseObject: value,
                                BaseForm: 'Collection',
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    }
                    //打开订单详情模块---预收款
                    self.showReceive = function (value) {
                        console.log(value);
                        try {
                            app.loading(true);
                            var args = {
                                app: app,
                                Method: "Base",
                                BusinessObjectName: "AdvanceReceive",
                                BusinessObjectType: requirejs('AdvanceReceiveViewModel'),
                                html: "Views/AdvanceReceive/AdvanceReceive.html",
                                Models: self.AdvanceReceiveList,
                                baseObject: value,
                                BaseForm: 'AdvanceReceive',
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //打开订单详情模块---应付款
                    self.showAccount = function (value) {
                        try {
                            //ToDo
                            app.loading(true);
                            var BaseObj = ko.observable();
                            BaseObj.DocEntry = ko.observable();
                            BaseObj.DocEntry(value.BaseEntry());
                            var args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "AccountsPayable",
                                BusinessObjectType: requirejs('AccountsPayableViewModel'),
                                html: "Views/AccountsPayable/AccountsPayable.html",
                                baseObject: BaseObj
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    };
                }

                //gridview(文件管理)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList6 = [];

                    //添加行
                    self.newLineEvent6 = function (obj, files) {
                        try {
                            self.ReimbursementLineGridView6.addRow({
                                DocEntry: self.Reimbursement.DocEntry(),
                                CompanyId: "seajet",
                                LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementAttLines().concat(DeleteDataList6)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementAttLines().concat(DeleteDataList6)),
                                UploadDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                UploadUserId: app.user.userId(),
                                UploadUser: app.user.userName(),
                                Imgs: "",
                                ImgName: "",
                                UIStatus: "New",
                                ObjectType: "Reimbursement"
                            });
                            if (self.Reimbursement.UIStatus() === "Original")
                                self.Reimbursement.UIStatus("Modify");
                            self.isSave(true);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    self.saveAttachmentLine = function () { }

                    //删除行
                    self.deleteLineEvent6 = function () {
                        try {
                            var line = self.ReimbursementLineGridView6.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList6.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView6.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //银行水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.Reimbursement.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.OtherCash = ko.observable(false);
                self.PaymentTypeChangeEvent = function (value) {
                    try {
                        console.log(value);
                        if (value === "OtherCash") {
                            self.OtherCash(true);
                        } else {
                            self.OtherCash(false);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }


                //分摊报销功能按钮
                {
                    self.EditText = ko.observable(0);
                    self.EditCount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Reimbursement.ReimbursementDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Reimbursement.ReimbursementDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.Reimbursement.ReimbursementDividingLines(), function (item, index) {
                            item.DocDate(self.EditText());
                        });
                    };

                    //分摊明细选择组织机构
                    {
                        var eachOrganization = function (obj, array) {
                            if (array === undefined) {
                                array = [];
                                array.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                array.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" });
                            }
                            ko.utils.arrayForEach(obj, function (item, index) {

                                array.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: item.code, Relationship: "OR" });

                                if (item.children.length > 0) {
                                    eachOrganization(item.children, array);
                                }

                            });
                            return array;
                        }

                        //分摊明细选择组织机构
                        self.selectOrganizationEvent = function () {
                            try {

                                app.loading(true);
                                var treeId = "#" + self.modelId + "-Organizationtree";
                                MagicBox.Tree.initializer(treeId);
                                var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                                //使用正则全部匹配
                                var reg = new RegExp("HtmlStringTemplate", "g");
                                var newString = self.modelId;
                                htmlContent = htmlContent.replace(reg, newString);

                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ],
                                    },
                                };

                                Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
                                    var organizationUser = ko.mapping.fromJS(result);

                                    var args = {
                                        init: {
                                            title: "组织机构",
                                            data: {
                                                organizationUser: organizationUser,
                                            },
                                            htmlContent: htmlContent
                                        },
                                        bindEventHandle: {
                                            confirm: function () {
                                                var thisSelf = this;
                                                var element = $(treeId + ".tree .selectedItem");
                                                var line = ko.dataFor(element[0]);

                                                app.loading(true);

                                                //获取当前部门下的部门
                                                {
                                                    Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(line.code()),
                                                        function (res) {
                                                            if (res.length > 0) {

                                                                var conds = eachOrganization(res);
                                                                if (conds.length > 0) {
                                                                    conds[2]["BracketOpenNum"] = 1;
                                                                    conds[conds.length - 1]["BracketCloseNum"] = 1;
                                                                }

                                                                //获取组织下的人员
                                                                {
                                                                    var criteria = {
                                                                        type: "Search",
                                                                        Parameter: {
                                                                            LoadChildren: "NoLoad",
                                                                            Conditions: conds
                                                                        }
                                                                    };

                                                                    Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria),
                                                                        function (res) {
                                                                            if (res.RecordCount > 0) {
                                                                                var avgAmount = (self.Reimbursement.ReimbursementAmount() / res.RecordCount).Digits2();
                                                                                var sumAvgAmount = 0.0;
                                                                                //自动添加行
                                                                                ko.utils.arrayForEach(res.data, function (item, index) {
                                                                                    if (res.RecordCount === (index + 1)) {
                                                                                        avgAmount = (self.Reimbursement.ReimbursementAmount() - sumAvgAmount).Digits2();
                                                                                    }
                                                                                    self.ReimbursementLineGridView3.addRow({
                                                                                        DocEntry: self.Reimbursement.DocEntry(),
                                                                                        LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                                                                        //InvCompanyCode: item.CompanyId,
                                                                                        //InvCompanyName: item.CompanyName,
                                                                                        InvOrganizationCode: item.OrganizationCode,
                                                                                        InvOrganizationName: item.OrganizationName,
                                                                                        EmployeeId: item.EmployeeId,
                                                                                        EmployeeName: item.EmployeeName,
                                                                                        Count: 1,
                                                                                        Amount: avgAmount,
                                                                                        DocDate: (new Date()).format("yyyy-MM-dd"),
                                                                                        UIStatus: "New"
                                                                                    });
                                                                                    sumAvgAmount += avgAmount;
                                                                                });

                                                                                app.loading(false);
                                                                            }

                                                                        },
                                                                        function (err) {
                                                                            app.message(err);
                                                                        });
                                                                }


                                                            }
                                                        },
                                                        function (err) {
                                                            app.message(err);
                                                        });
                                                }

                                                thisSelf.closing();
                                            },
                                            cancel: function () {
                                                var thisSelf = this;
                                                thisSelf.closing();
                                            }
                                        }
                                    };
                                    Common.message.ShowCustomer(app, args);

                                }, function (error) {
                                    app.message(error);
                                });

                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }

                    //excel导入功能
                    self.excelImportToGridView3Event = function (files, gridViewId) {
                        try {
                            var file = files[0];
                            var reader = new FileReader();
                            app.loading(true);

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
                                    //wb.SheetNames[0]是获取Sheets中第一个Sheet的名字
                                    //wb.Sheets[Sheet名]获取第一个Sheet的数据
                                    self.cn = 0;
                                    var dataList = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                                    var recordCount = dataList.length;
                                    for (var i = 0; i < recordCount; i++) {
                                        var line = dataList[i];
                                        if (Common.Utilities.isEmpty(line["姓名"])) {
                                            app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                            return;
                                        }

                                        var newLine = self.ReimbursementLineGridView3.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                            Count: parseFloat(line["数量"]) > 0 ? parseFloat(line["数量"]) : 1,
                                            Amount: parseFloat(line["金额"].replace(',', '')),
                                            DocDate: (new Date(line["分摊日期"])).format("yyyy-MM-dd"),
                                            UIStatus: "New"
                                        });

                                        var InvOrganizationName = line["部门"];
                                        var EmployeeName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ];
                                        if (Common.Utilities.isEmpty(InvOrganizationName) === false) {
                                            conditions.push({ FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: InvOrganizationName, Relationship: "AND" });
                                        }
                                        if (Common.Utilities.isEmpty(EmployeeName) === false) {
                                            conditions.push({ FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: EmployeeName, Relationship: "AND" });
                                        }
                                        //获取分支机构
                                        var criteria = {
                                            type: "Search",
                                            Parameter: {
                                                LoadChildren: "NoLoad",
                                                Conditions: conditions
                                            }
                                        };
                                        var requestData = {
                                            newLine: newLine,
                                            RecordCount: recordCount
                                        };
                                        Common.Utilities.ajaxWithData("api/Employee/GetRecords", criteria, requestData, function (response, requestData) {
                                            if (response.RecordCount >= 1) {
                                                requestData.newLine.InvOrganizationCode(response.data[0].OrganizationCode);
                                                requestData.newLine.InvOrganizationName(response.data[0].OrganizationName);
                                                requestData.newLine.EmployeeId(response.data[0].EmployeeId);
                                                requestData.newLine.EmployeeName(response.data[0].EmployeeName);
                                                self.cn++;
                                                if (requestData.RecordCount === self.cn) {
                                                    app.loading(false);
                                                }
                                            }
                                        }, function (e) {
                                            app.message(e);
                                        });
                                    }
                                }
                                catch (e) {
                                    app.message(e);
                                }
                            };

                            reader.onloadend = function (arg1) {
                                console.log(arg1);
                                app.loading(false);
                            }

                            reader.readAsArrayBuffer(file);

                        } catch (e) {
                            app.message(e);
                        }

                    }

                }

                //财务记账
                self.jouranlAccountEvent_bak = function () {
                    try {
                        app.loading(true);
                        var args = {
                            modelForm: true,
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "JournalEntry",
                            BusinessObjectType: JournalEntryViewModel,
                            html: "Views/JournalEntry/JournalEntry.html",
                            Models: null,
                            baseObject: self.Reimbursement,
                            callback: function (value) {
                                dataloading(value);
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.isSave()) {
                            //自动保存
                            self.saveEvent(null,null,selectJE);
                        }
                        else {
                            selectJE();
                        }
                        
                    } catch (e) {
                        app.message(e);
                    }
                };

                //选择凭证模板
                var selectJE = function () {
                    if (self.Reimbursement.IsJE() === 'Yes') {
                        var args = {
                            modelForm: true,
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "FI_JournalEntry_View",
                            BusinessObjectType: FI_JournalEntry_ViewViewModel,
                            html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                            Models: null,
                            baseOrder: self.Reimbursement,
                            baseTemplate: null,
                            callback: function (value) {
                                dataloading(value);
                            }
                        };
                        Common.Utilities.show(args);
                        return;
                    }
                    var IsSalary = 'N';
                    if (self.Reimbursement.CostTypeType() === 'Salary' || self.Reimbursement.CostTypeType() === 'A') {
                        IsSalary = 'Y';
                    }
                    var conds = [
                        { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Reimbursement', Relationship: "AND" },
                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Reimbursement.InvCompanyId(), Relationship: "AND" },//记账公司
                        { FieldName: "IsSalary", Operation: "EQUAL", ConditionValue: IsSalary, Relationship: "AND" },//记账公司
                    ];
                    var args = {
                        url: "api/V_FI_FinModel/GetRecords",
                        isSingle: true,
                        title: "分录配置",
                        searchField: "模板名称",
                        primaryKey: "TempName",
                        init: {
                            fields: [
                                { name: "DocEntry", description: "模板编号", width: 100 },
                                { name: "TempName", description: "模板名称", width: 250 },
                            ]
                        },
                        model: function (entity) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.DocEntry = ko.observable(entity.DocEntry);
                            myself.TempName = ko.observable(entity.TempName);
                            myself.PostingByName = ko.observable(entity.PostingByName);
                            myself.AbstractView = ko.observable(entity.AbstractView);
                            myself.ActName = ko.observable(entity.ActName);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                        },
                        selectedCallBack: function (selectedData) {
                            app.loading(true);
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.Reimbursement,
                                baseTemplate: selectedData,
                                callback: function (value) {
                                    dataloading(value);
                                }
                            };
                            Common.Utilities.show(args);
                        },
                        noSelectedValueCallBack: function () {
                            //line.VendorView(null);
                            //line.VendorFrom(null);
                            //line.Vendor(null);
                        }
                    };
                    Common.ChooseFormList.show(app, args);
                }
                //保存发票信息
                self.InvoiceUploaderEvent = function () {
                    try {
                        var flag = true;
                        $.each(self.Reimbursement.ReimbursementLines(), function (index, data) {
                            if (Common.Utilities.isEmpty(data.VatName()) === false && data.VatCode() !== '22') {
                                if (Common.Utilities.isEmpty(data.AmountBeforeVat()) || Common.Utilities.isEmpty(data.InvoiceCode()) || Common.Utilities.isEmpty(data.InvoiceNo())) {
                                    flag = false;
                                    return false;
                                }
                            }
                        });
                        if (flag) {
                            self.Reimbursement.IsWaitInvoice('No');

                            Common.Utilities.ajax("api/Reimbursement/SaveInvoice", ko.toJSON(self.Reimbursement),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        dataloading(response.data.DocEntry);
                                        if (options.Method === "Search") {
                                            if (options.callback) {
                                                options.callback();
                                            }
                                        }
                                        else {
                                            options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                            self.isSave(false);
                                        }
                                        toastr.success('保存成功!');
                                        app.loading(false);
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    self.Reimbursement.IsWaitInvoice('Yes');
                                    app.message(e);
                                }
                            );

                        }

                    } catch (e) {
                        app.message(e);
                    }
                }

                //固定资产资本化
                self.CapitalizationEvent = function () {
                    try {
                        Common.Utilities.ajax("api/Reimbursement/SaveCapitalization", ko.toJSON(self.Reimbursement),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        dataloading(response.data.DocEntry);
                                        if (options.Method === "Search") {
                                            if (options.callback) {
                                                options.callback();
                                            }
                                        }
                                        else {
                                            options.Models.splice(0, 0, new myModel.Borrow(response.data));
                                            self.isSave(false);
                                        }
                                        toastr.success('保存成功!');
                                        app.loading(false);
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    app.message(e);
                                }
                            );
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "组织机构",
                                    data: {
                                        organizationUser: organizationUser,
                                    },
                                    htmlContent: htmlContent
                                },
                                bindEventHandle: {
                                    confirm: function () {
                                        var thisSelf = this;
                                        var element = $(treeId + ".tree .selectedItem");
                                        var line = ko.dataFor(element[0]);
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.InvOrganizationCode(response.data[0].Code);
                                obj.InvOrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                }

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/CostType/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "费用编码", width: 80 },
                                        { name: "Name", description: "费用名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CostTypeCode(selectedData.Code);
                                    obj.CostTypeName(selectedData.Name);
                                    obj.CostTypeType(selectedData.Type);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCostTypeNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CostTypeCode(response.data[0].Code);
                                    obj.CostTypeName(response.data[0].Name);
                                    obj.CostTypeType(response.data[0].Type);
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////费用车辆/////////////////////////////////////////////////////////
                {
                    //选择
                    self.selectVehicleEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions > 0) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/VehicleManagement/GetRecords",
                                isSingle: true,
                                title: "请选择费用车辆",
                                searchField: "名称",
                                primaryKey: "PlateNumber",
                                init: {
                                    fields: [
                                        { name: "Name", description: "费用车辆名称", width: 80 },
                                        { name: "PlateNumber", description: "车牌号", width: 100 },
                                        { name: "Code", description: "费用车辆编码", width: 50 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.PlateNumber = ko.observable(entity.PlateNumber);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.VehicleCode(selectedData.Code);
                                    obj.VehicleName(selectedData.PlateNumber);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.VehicleCode(null);
                                        obj.VehicleName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeVehicleEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "PlateNumber", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/VehicleManagement/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.VehicleCode(response.data[0].Code);
                                    obj.VehicleName(response.data[0].PlateNumber);
                                } else {
                                    self.selectVehicleEvent(obj, conditions);
                                }
                            } else {
                                obj.VehicleCode(null);
                                obj.VehicleName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////收款公司/////////////////////////////////////////////////////////
                {
                    //收款公司
                    self.selectBusinessPartnerEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "收款公司",
                                searchField: "名称",
                                primaryKey: "BPName",
                                init: {
                                    fields: [
                                        { name: "BPCode", description: "公司编码", width: 80 },
                                        { name: "ShortName", description: "公司简称", width: 120 },
                                        { name: "BPName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BPCode = ko.observable(entity.BPCode);
                                    myself.BPName = ko.observable(entity.BPName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BPCode(selectedData.BPCode);
                                    obj.BPName(selectedData.BPName);


                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                            ],
                                        },
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BPCode(null);
                                        obj.BPName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBusinessPartnerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BPCode(null);
                                obj.BPName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BPCode(response.data[0].BPCode);
                                    obj.BPName(response.data[0].BPName);


                                    var cri = {
                                        type: "Search",
                                        Parameter: {
                                            RowsPerPage: 1,
                                            PageIndex: 1,
                                            Conditions: [
                                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                            ],
                                        },
                                    };

                                    Common.Utilities.ajax("api/BusinessPartner/GetBusinessPartnerAccounts", JSON.stringify(cri), function (res) {
                                        if (res.RecordCount >= 1) {
                                            obj.Bank(res.data[0].Bank);
                                            obj.AccountName(res.data[0].AccountName);
                                            obj.AccountCode(res.data[0].AccountCode);
                                            obj.Currency(res.data[0].Currency);
                                        } else {
                                            obj.Bank(null);
                                            obj.AccountName(null);
                                            obj.AccountCode(null);
                                            obj.Currency(null);
                                        }
                                    }, function (error) {
                                        app.message(error);
                                    });

                                } else {
                                    self.selectBusinessPartnerEvent(obj, conditions);
                                }
                            } else {
                                obj.BPCode(null);
                                obj.BPName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////账户信息/////////////////////////////////////////////////////////
                {
                    //账户信息
                    self.selectAccountEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetBusinessPartnerAccounts",
                                isSingle: true,
                                title: "业务伙伴账户信息",
                                searchField: "账户名称",
                                primaryKey: "AccountName",
                                init: {
                                    fields: [
                                        { name: "Bank", description: "开户银行", width: 120 },
                                        { name: "AccountName", description: "开户名", width: 160 },
                                        { name: "AccountCode", description: "账号", width: 120 },
                                        { name: "Currency", description: "币种", width: 50 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Bank = ko.observable(entity.Bank);
                                    myself.AccountName = ko.observable(entity.AccountName);
                                    myself.AccountCode = ko.observable(entity.AccountCode);
                                    myself.Currency = ko.observable(entity.Currency);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.Bank(selectedData.Bank);
                                    obj.AccountName(selectedData.AccountName);
                                    obj.AccountCode(selectedData.AccountCode);
                                    obj.Currency(selectedData.Currency);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.Bank(null);
                                        obj.AccountName(null);
                                        obj.AccountCode(null);
                                        obj.Currency(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeAccountEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.Bank(null);
                                obj.AccountName(null);
                                obj.AccountCode(null);
                                obj.Currency(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                { FieldName: "AccountName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetBusinessPartnerAccounts", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.Bank(response.data[0].Bank);
                                    obj.AccountName(response.data[0].AccountName);
                                    obj.AccountCode(response.data[0].AccountCode);
                                    obj.Currency(response.data[0].Currency);
                                } else {
                                    self.selectAccountEvent(obj, conditions);
                                }
                            } else {
                                obj.Bank(null);
                                obj.AccountName(null);
                                obj.AccountCode(null);
                                obj.Currency(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }


                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions, arg1, arg2, arg3) {
                        try {

                            if (Common.Utilities.isEmpty(self.Reimbursement.PaymentType())) {
                                app.message("请选择付款的方式");
                                return;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Reimbursement.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.Reimbursement.PaymentType() === "Company") {
                                conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                            }

                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "请选择银行",
                                searchField: "开户名",
                                primaryKey: "BankName",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 40 },
                                        { name: "Name", description: "简码", width: 60 },
                                        { name: "BankName", description: "银行", width: 100 },
                                        { name: "Currency", description: "币种", width: 50 },
                                        { name: "Account", description: "账户", width: 100 },
                                        { name: "UserName", description: "开户名", width: 100 },
                                    ]
                                },
                                model: function (Bank) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(Bank.Code);
                                    myself.Name = ko.observable(Bank.Name);
                                    myself.BankName = ko.observable(Bank.BankName);
                                    myself.Currency = ko.observable(Bank.Currency);
                                    myself.Account = ko.observable(Bank.Account);
                                    myself.UserName = ko.observable(Bank.UserName);
                                    myself.VoucherRoleO = ko.observable(Bank.VoucherRoleO);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Reimbursement.BankCode(selectedData.Code);
                                    self.Reimbursement.BankName(selectedData.BankName);
                                    self.Reimbursement.BankAccount(selectedData.Account);
                                    self.Reimbursement.CommiessionCurrency(selectedData.Currency);
                                    self.Reimbursement.VoucherNo(selectedData.VoucherRoleO);
                                    self.Reimbursement.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Reimbursement.BankCode(null);
                                        self.Reimbursement.BankName(null);
                                        self.Reimbursement.BankAccount(null);
                                        self.Reimbursement.CommiessionCurrency(null);
                                        self.Reimbursement.VoucherNo(null);
                                        self.Reimbursement.PayDate(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //银行值发生改变时触发
                    self.changeBankNameEvent = function (value) {
                        try {

                            if (Common.Utilities.isEmpty(self.Reimbursement.PaymentType())) {
                                self.Reimbursement.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.Reimbursement.BankCode(null);
                                self.Reimbursement.BankName(null);
                                self.Reimbursement.BankAccount(null);
                                self.Reimbursement.CommiessionCurrency(null);
                                self.Reimbursement.VoucherNo(null);
                                self.Reimbursement.PayDate(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Reimbursement.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Reimbursement.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Reimbursement.PaymentType() === "Company") {
                                    conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                                } else {
                                    conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                }
                            }
                            //获取数据
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.Reimbursement.BankCode(response.data[0].Code);
                                    self.Reimbursement.BankName(response.data[0].BankName);
                                    self.Reimbursement.BankAccount(response.data[0].Account);
                                    self.Reimbursement.CommiessionCurrency(response.data[0].Currency);
                                    self.Reimbursement.VoucherNo(response.data[0].VoucherRoleO);
                                    self.Reimbursement.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Reimbursement.BankCode(null);
                                self.Reimbursement.BankName(null);
                                self.Reimbursement.BankAccount(null);
                                self.Reimbursement.CommiessionCurrency(null);
                                self.Reimbursement.VoucherNo(null);
                                self.Reimbursement.PayDate(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }

                /////////////私人费用人员选择/////////////////////////////////////////////////////////
                {
                    //私人费用人员选择
                    self.selectEmployeePersonNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "私人费用",
                                searchField: "私人费用",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeId", description: "工号", width: 80 },
                                        { name: "EmployeeName", description: "姓名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);

                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.EmployeePersonId(selectedData.EmployeeId);
                                    obj.EmployeePersonName(selectedData.EmployeeName);

                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.EmployeePersonId(null);
                                        obj.EmployeePersonName(null);

                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeePersonName = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.EmployeePersonId(null);
                                obj.EmployeePersonName(null);

                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.EmployeePersonId(response.data[0].EmployeeId);
                                    obj.EmployeePersonName(response.data[0].EmployeeName);

                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                    }
                                } else {
                                    self.selectEmployeePersonNameEvent(obj, conditions);
                                }
                            } else {
                                obj.EmployeePersonId(null);
                                obj.EmployeePersonName(null);

                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }


                //表格 - 漏斗
                {

                    /////////////费用明细（按发票项目选择）/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedReimbursementTypeNameEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/ReimbursementType/GetRecords",
                                    isSingle: true,
                                    title: "费用明细（按发票项目选择）",
                                    searchField: "名称",
                                    primaryKey: "ReimbursementTypeName",
                                    init: {
                                        fields: [
                                            { name: "ReimbursementTypeCode", description: "代码", width: 70 },
                                            { name: "ReimbursementTypeName", description: "名称", width: 140 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.ReimbursementTypeCode = ko.observable(entity.ReimbursementTypeCode);
                                        myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.ReimbursementTypeCode(selectedData.ReimbursementTypeCode);
                                        line.ReimbursementTypeName(selectedData.ReimbursementTypeName);
                                        if (self.Reimbursement.ReimbursementLines().length > 1) {
                                            self.changeReim(line);
                                        }
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.ReimbursementTypeCode(null);
                                            line.ReimbursementTypeName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changeReimbursementTypeNameEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/ReimbursementType/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.ReimbursementTypeCode(response.data[0].ReimbursementTypeCode);
                                        line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                        if (self.Reimbursement.ReimbursementLines().length > 1) {
                                            self.changeReim(line);
                                        }
                                    }
                                } else {
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }
                        //费用名称改变时统一
                        self.changeReim = function (line) {
                            if (self.Reimbursement.ReimbursementLines().length > 1) {
                                for (var m in self.Reimbursement.ReimbursementLines()) {
                                    self.Reimbursement.ReimbursementLines()[m].ReimbursementTypeCode(line.ReimbursementTypeCode());
                                    self.Reimbursement.ReimbursementLines()[m].ReimbursementTypeName(line.ReimbursementTypeName());
                                }
                            }
                        }
                    }

                    /////////////发票类型/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedVatEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Vat/GetRecords",
                                    isSingle: true,
                                    title: "发票类型",
                                    searchField: "名称",
                                    primaryKey: "VatName",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "名称", width: 180 },
                                            { name: "Rate", description: "税率", width: 80 },
                                            { name: "Code", description: "代码", width: 60 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Code = ko.observable(entity.Code);
                                        myself.Name = ko.observable(entity.Name);
                                        myself.Rate = ko.observable(entity.Rate);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.VatCode(selectedData.Code);
                                        line.VatName(selectedData.Name);
                                        line.VatRate(selectedData.Rate);
                                        if (!Common.Utilities.isEmpty(line.Amount())) {
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
                                        }
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.VatCode(null);
                                            line.VatName(null);
                                            line.VatRate(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changeVatEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/Vat/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.VatCode(response.data[0].Code);
                                        line.VatName(response.data[0].Name);
                                        line.VatRate(response.data[0].Rate);
                                    } else {
                                        self.selectedVatEvent(line, conditions);
                                    }
                                } else {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }
                    }

                    /////////////分摊明细选择所属部门/////////////////////////////////////////////////////////
                    {
                        //选择部门
                        self.selectLineDepartmentEvent = function (obj) {
                            try {
                                app.loading(true);
                                var treeId = "#" + self.modelId + "-Organizationtree";
                                MagicBox.Tree.initializer(treeId);
                                var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                                //使用正则全部匹配
                                var reg = new RegExp("HtmlStringTemplate", "g");
                                var newString = self.modelId;
                                htmlContent = htmlContent.replace(reg, newString);

                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ],
                                    },
                                };

                                var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                                var organizationUser = ko.mapping.fromJS(result);

                                var args = {
                                    init: {
                                        title: "组织机构",
                                        data: {
                                            organizationUser: organizationUser,
                                        },
                                        htmlContent: htmlContent
                                    },
                                    bindEventHandle: {
                                        confirm: function () {
                                            var thisSelf = this;
                                            var element = $(treeId + ".tree .selectedItem");
                                            var line = ko.dataFor(element[0]);
                                            obj.InvOrganizationCode(line.code());
                                            obj.InvOrganizationName(line.name());
                                            thisSelf.closing();
                                        },
                                        cancel: function () {
                                            var thisSelf = this;
                                            thisSelf.closing();
                                        }
                                    }
                                };
                                Common.message.ShowCustomer(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        }

                        //清理选择部门
                        self.changeLineDepartmentEvent = function (obj, value) {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
                                return;
                            }
                        }
                    }

                    /////////////分摊选择人员/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectUserEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" }
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/Employee/GetRecords",
                                    isSingle: true,
                                    title: "选择分摊人员",
                                    searchField: "姓名",
                                    primaryKey: "EmployeeName",
                                    init: {
                                        fields: [
                                            { name: "EmployeeName", description: "姓名", width: 100 },
                                            { name: "OrganizationName", description: "部门名称", width: 100 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.EmployeeId = ko.observable(entity.EmployeeId);
                                        myself.EmployeeName = ko.observable(entity.EmployeeName);
                                        myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                        myself.OrganizationName = ko.observable(entity.OrganizationName);
                                        //myself.CompanyId = ko.observable(entity.CompanyId);
                                        //myself.CompanyName = ko.observable(entity.CompanyName);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.EmployeeId(selectedData.EmployeeId);
                                        line.EmployeeName(selectedData.EmployeeName);
                                        line.InvOrganizationCode(selectedData.OrganizationCode);
                                        line.InvOrganizationName(selectedData.OrganizationName);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.EmployeeId(null);
                                            line.EmployeeName(null);
                                            line.InvOrganizationCode(null);
                                            line.InvOrganizationName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //值改变时触发
                        self.changeUserEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.EmployeeId(null);
                                    line.EmployeeName(null);
                                    line.InvOrganizationCode(null);
                                    line.InvOrganizationName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" },
                                    { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.EmployeeId(response.data[0].EmployeeId);
                                        line.EmployeeName(response.data[0].EmployeeName);
                                        line.InvOrganizationCode(response.data[0].OrganizationCode);
                                        line.InvOrganizationName(response.data[0].OrganizationName);
                                    } else {
                                        self.selectUserEvent(line, conditions);
                                    }
                                } else {
                                    line.EmployeeId(null);
                                    line.EmployeeName(null);
                                    line.InvOrganizationCode(null);
                                    line.InvOrganizationName(null);
                                    app.message("您输入的值不存在，请重新输入");
                                }
                            }
                            catch (e) {
                                app.message(e);
                            } finally {
                                app.loading(false);
                            }
                        }
                    }

                }

            }

            //打开详情---固定资产
            self.showAsset = function (value) {
                try {
                    app.loading(true);
                    console.log(value.AssetCode());
                    if (Common.Utilities.isEmpty(value.AssetCode())) {
                        app.message("固定资产还未资产化，不能查看！");
                    } else {
                        var args = {
                            app: app,
                            Method: "Base",
                            BusinessObjectName: "FixedAssets",
                            BusinessObjectType: requirejs('FixedAssetsViewModel'),
                            html: "Views/FixedAssets/FixedAssets.html",
                            Models: self.FixedAssetsList,
                            baseObject: value,
                            BaseForm: 'FixedAssets',
                        };
                        Common.Utilities.show(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            }
        };
        return ReimbursementViewModel;
    });
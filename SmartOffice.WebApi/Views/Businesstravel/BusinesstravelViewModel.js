require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessTravelModel: "Views/Models/BusinessTravelModel",
        JournalEntryViewModel: "Views/JournalEntry/JournalEntryViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'BusinessTravelModel', 'JournalEntryViewModel', 'FI_JournalEntry_ViewViewModel'],
    function (Enumerator, BusinessTravelModel, JournalEntryViewModel, FI_JournalEntry_ViewViewModel) {
        var BusinessTravelViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BusinessTravelInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BusinessTravelModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //收款核销
            self.BusinessTravel = new myModel.BusinessTravel({});

            //列表
            self.BusinessTravelLineGridView = new MagicBox.GridView();
            //列表1【报销明细】
            self.BusinessTravelLineGridView1 = new MagicBox.GridView();
            //列表2【冲销明细】
            self.BusinessTravelLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.BusinessTravelLineGridView3 = new MagicBox.GridView();
            //列表【文件管理】
            self.BusinessTravelLineGridView4 = new MagicBox.GridView();
            //列表5【冲应付明细】
            self.BusinessTravelLineGridView5 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);
            //应付款余额
            self.accountsPayableBalance = ko.observable(0);

            //合计计算
            self.sum = {
                //分摊明细数量
                qtyTotal: ko.observable(0),
                //分摊明细金额
                amountTotal: ko.observable(0),
                //费用明细金额
                costAmountTotal: ko.observable(0),
                //费用明细单据张数
                costQtyTotal: ko.observable(0),
                //冲销明细
                writeOffBorrowTotal: ko.observable(0),
                //还款金额
                writeOffAmountTotal: ko.observable(0),
                //冲应付明细---应付款
                writeOffAccountsPayable: ko.observable(0),
                writeOffAccountsPayableTotal: ko.observable(0)
            }

            var flagData = ko.observable(false);
            var borrowBalanceflagData = ko.observable(false);
            var accountsPayableBalanceflagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.BusinessTravelLineGridView.initializer({
                            objectName: "BusinessTravelLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.BusinessTravelLine,
                            models: self.BusinessTravel.BusinessTravelLines,
                        });

                        //gridView1 初始化【报销明细】
                        self.BusinessTravelLineGridView1.initializer({
                            objectName: "BusinessTravelLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.BusinessTravelLine,
                            models: self.BusinessTravel.BusinessTravelLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.BusinessTravelLineGridView2.initializer({
                            objectName: "BusinessTravelLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.BusinessTravelRepaymentLine,
                            models: self.BusinessTravel.BusinessTravelRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.BusinessTravelLineGridView3.initializer({
                            objectName: "BusinessTravelLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.BusinessTravelDividingLine,
                            models: self.BusinessTravel.BusinessTravelDividingLines,
                        });

                        //gridView4 初始化列表【文件管理】
                        self.BusinessTravelLineGridView4.initializer({
                            objectName: "BusinessTravelLineGridView4",
                            tableId: self.modelId + "-gridview4",
                            isNavigator: false,
                            model: myModel.BusinessTravelAttLine,
                            models: self.BusinessTravel.BusinessTravelAttLines,
                        });

                        //gridView5 初始化【冲应付明细】
                        self.BusinessTravelLineGridView5.initializer({
                            objectName: "BusinessTravelLineGridView5",
                            tableId: self.modelId + "-gridview5",
                            isNavigator: false,
                            model: myModel.BusinessTravelAccountsPayableLine,
                            models: self.BusinessTravel.BusinessTravelAccountsPayableLines,
                        });
                    }

                    /*-------------------------------------------------------------*/

                    //初始化数据
                    dataloading();

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessTravelLineGridView.loading();
                        var State1 = self.BusinessTravelLineGridView1.loading();
                        var State2 = self.BusinessTravelLineGridView2.loading();
                        var State3 = self.BusinessTravelLineGridView3.loading();
                        var State4 = self.BusinessTravelLineGridView4.loading();
                        var State5 = self.BusinessTravelLineGridView5.loading();
                        if (flagData() === true && State === false && State1 === false && State2 === false && State3 === false && State4 === false && State5 === false) {
                            if (self.BusinessTravel.Canceled() === "Yes"//单据已取消
                                || self.BusinessTravel.DocStatus() === "Close"//单据已关闭
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager" || app.user.userId() === '28' //谷总可见
                                || (self.BusinessTravel.CreatorId() !== undefined && self.BusinessTravel.CreatorId().toString() === app.user.userId())
                            ) {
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
                            self.sum.costQtyTotal(0);
                            self.sum.writeOffBorrowTotal(0);
                            self.sum.writeOffAmountTotal(0);
                            self.sum.writeOffAccountsPayable(0);
                            self.sum.writeOffAccountsPayableTotal(0);

                            //费用明细
                            for (var i in self.BusinessTravel.BusinessTravelLines()) {
                                var line = self.BusinessTravel.BusinessTravelLines()[i];
                                console.log("line computed BusinessTravelLine");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                }
                            }

                            //分摊明细
                            var rc = 0;
                            for (var i in self.BusinessTravel.BusinessTravelDividingLines()) {
                                var line = self.BusinessTravel.BusinessTravelDividingLines()[i];

                                if (rc === (index + 1)) {
                                    avgAmount = (self.BusinessTravel.Amount() - sumAvgAmount).Digits2();
                                }
                                if (line.UIStatus() !== "Delete") {
                                    rc++;
                                }
                            }
                            var avgAmount = (self.BusinessTravel.Amount() / rc).Digits2();
                            var sumAvgAmount = 0.0;
                            var index = 0;
                            for (var i in self.BusinessTravel.BusinessTravelDividingLines()) {
                                var line = self.BusinessTravel.BusinessTravelDividingLines()[i];
                                console.log("line computed BusinessTravelDividingLines");
                                if (line.UIStatus() !== "Delete") {
                                    index++;

                                    if (rc === index) {
                                        avgAmount = (self.BusinessTravel.Amount() - sumAvgAmount).Digits2();
                                    }
                                    if (self.BusinessTravel.ShareType() === "All") {
                                        line.Amount(avgAmount);
                                    }
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    sumAvgAmount += avgAmount;
                                }
                            }

                            //冲销明细
                            for (var i in self.BusinessTravel.BusinessTravelRepaymentLines()) {
                                var line = self.BusinessTravel.BusinessTravelRepaymentLines()[i];
                                console.log("line computed BusinessTravelRepaymentLines");
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffBorrowTotal((self.sum.writeOffBorrowTotal() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAmountTotal((self.sum.writeOffAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲应付明细
                            for (var i in self.BusinessTravel.BusinessTravelAccountsPayableLines()) {
                                var line = self.BusinessTravel.BusinessTravelAccountsPayableLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAccountsPayable((self.sum.writeOffAccountsPayable() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAccountsPayableTotal((self.sum.writeOffAccountsPayableTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //if (self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() === 'NoNeedPay') {
                            //    app.message("需要支付的金额不为零，不能选择无需支付");
                            //    self.BusinessTravel.PaymentType("");
                            //    return false;
                            //}

                            //记录状态
                            var uiStatus = self.BusinessTravel.UIStatus();
                            var status = self.BusinessTravel.Status();
                            //self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(self.BusinessTravel.AllowanceAmount())).Digits2());
                            self.sum.costAmountTotal((self.sum.costAmountTotal()).Digits2());
                            self.BusinessTravel.ReimbursementAmount(self.sum.costAmountTotal());
                            self.BusinessTravel.WriteOffAmount(self.sum.writeOffAmountTotal());
                            self.BusinessTravel.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2());

                            //回写状态
                            self.BusinessTravel.UIStatus(uiStatus);
                            self.BusinessTravel.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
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
                Common.Utilities.ajax("api/BusinessTravel/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.BusinessTravel, response.data[0], self.BusinessTravel);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave() && !self.OrderDisable()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BusinessTravelClose(args);
                        }
                    });
                }
                else {
                    app.BusinessTravelClose(args);
                }
            };


            //事件处理
            {

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //保存前验证
                        {
                            if (Common.Utilities.isEmpty(self.BusinessTravel.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() !== 'NoNeedPay') {
                                if (Common.Utilities.isEmpty(self.BusinessTravel.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }

                            if (self.BusinessTravel.CostTypeType() === "Car") {
                                if (Common.Utilities.isEmpty(self.BusinessTravel.VehicleCode())) {
                                    app.message("请选择费用车辆");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.BusinessTravel.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }

                            if (self.BusinessTravel.BusinessTravelLines().length <= 0) {
                                app.message("请添加报销明细");
                                return false;
                            }
                            if (self.BusinessTravel.ReimbursementType() === "Share") {
                                if (self.BusinessTravel.BusinessTravelDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (self.BusinessTravel.IsRepaymentBorrow() === "Yes") {
                                if (self.BusinessTravel.BusinessTravelRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }
                            //if (self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() === 'NoNeedPay') {
                            //    app.message("需要支付的金额不为零，不能选择无需支付");
                            //    self.BusinessTravel.PaymentType("");
                            //    return false;
                            //}
                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.BusinessTravel.BusinessTravelLines(), function (index, data) {
                                if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择费用名称");
                                    isNull = true;
                                    return false;
                                }
                                //if (Common.Utilities.isEmpty(data.DocDate())) {
                                //    app.message("费用明细,第" + (index + 1) + "行，请选择费用日期");
                                //    isNull = true;
                                //    return false;
                                //}
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Count())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请填写单据数量");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.VatName())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请选择发票类型");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-冲销明细
                        {
                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelRepaymentLines(), function (data, index) {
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
                            ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (data, index) {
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
                        if ((self.BusinessTravel.ReimbursementAmount() - self.BusinessTravel.WriteOffAmount()).Digits2() !== self.BusinessTravel.Amount().Digits2()) {
                            app.message("报销金额 - 冲销金额 ！= 需支付金额");
                            return false;
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelLines().push(line);
                    });
                    DeleteDataList1.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelRepaymentLines().push(line);
                    });
                    DeleteDataList3.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelDividingLines().push(line);
                    });
                    DeleteDataList4.forEach(function (line) {
                        self.BusinessTravel.BusinessTravelAttLines().push(line);
                    });


                    Common.Utilities.ajax("api/BusinessTravel/Save", ko.toJSON(self.BusinessTravel),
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
                                    options.Models.splice(0, 0, new myModel.BusinessTravel(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                DeleteDataList = [];
                                DeleteDataList1 = [];
                                DeleteDataList2 = [];
                                DeleteDataList3 = [];
                                DeleteDataList4 = [];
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

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.BusinessTravel.Canceled("Yes");
                                self.BusinessTravel.ApproveStatus("Rejected");
                                self.BusinessTravel.FinalState("Finish");
                                self.BusinessTravel.UpdatorId(app.user.userId());
                                self.BusinessTravel.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.BusinessTravel.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //完结事件(完结处理)
                self.finalEvent = function () {
                    try {
                        app.message("确认要完结此数据？", "YesNo", function (result) {
                            if (result) {
                                //完结前验证
                                if (Common.Utilities.isEmpty(self.BusinessTravel.VoucherNo()) && self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.PayDate())) {
                                    self.BusinessTravel.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.BusinessTravel.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.ReimbursementType())) {
                                    app.message("请选择报销类型");
                                    return false;
                                }
                                if (self.BusinessTravel.Amount() > 0 && self.BusinessTravel.PaymentType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.BusinessTravel.PayType())) {
                                        app.message("请选择支付方式");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.CostTypeCode())) {
                                    app.message("请选择费用类型");
                                    return false;
                                }

                                if (self.BusinessTravel.CostTypeType() === "Car") {
                                    if (Common.Utilities.isEmpty(self.BusinessTravel.VehicleCode())) {
                                        app.message("请选择费用车辆");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.InvCompanyId())) {
                                    app.message("请选择所属分公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.BusinessTravel.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                app.loading(true);
                                self.BusinessTravel.Canceled("No");
                                self.BusinessTravel.Closed("Yes");
                                self.BusinessTravel.DocStatus("Close");
                                self.BusinessTravel.UpdatorId(app.user.userId());
                                self.BusinessTravel.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.BusinessTravel.FinalState("Finish");
                                self.BusinessTravel.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印                
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.BusinessTravel.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.BusinessTravel.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.isSave()) {
                            //自动保存
                            self.saveEvent(null, null, selectJE);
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
                    if (self.BusinessTravel.IsJE() === 'Yes') {
                        var args = {
                            modelForm: true,
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "FI_JournalEntry_View",
                            BusinessObjectType: FI_JournalEntry_ViewViewModel,
                            html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                            Models: null,
                            baseOrder: self.BusinessTravel,
                            baseTemplate: null,
                            callback: function (value) {
                                dataloading(value);
                            }
                        };
                        Common.Utilities.show(args);
                        return;
                    }
                    var IsSalary = 'N';
                    if (self.BusinessTravel.CostTypeType() === 'Salary' || self.BusinessTravel.CostTypeType() === 'A') {
                        IsSalary = 'Y';
                    }
                    var conds = [
                        { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'BusinessTravel', Relationship: "AND" },
                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.BusinessTravel.InvCompanyId(), Relationship: "AND" },//记账公司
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
                                baseOrder: self.BusinessTravel,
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

                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.BusinessTravelLineGridView.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList)),
                                Currency: "CNY",
                                DetailType: "Traffic",
                                ReimbursementTypeCode: "JTF",
                                ReimbursementTypeName: "交通费",
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.BusinessTravelLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        try {
                            self.BusinessTravelLineGridView1.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList1)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelLines().concat(DeleteDataList1)),
                                Currency: "CNY",
                                DetailType: "Other",
                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.BusinessTravelLineGridView1.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList1.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView1.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //gridview(冲销明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newLineEvent2 = function () {
                        try {

                            var Creator = self.BusinessTravel.CreatorId();
                            var conds = [
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: Creator, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/Borrow/GetOpenBorrowList",
                                isSingle: false,
                                title: "未清的借款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "借款单号", width: 100 },
                                        { name: "CreateDate", description: "借款日期", width: 80 },
                                        { name: "Amount", description: "借款金额", width: 100 },
                                        { name: "OpenAmount", description: "未还金额", width: 100 },
                                        { name: "Remarks", description: "借款用途", width: 100 },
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
                                    //Creator,
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.BusinessTravelLineGridView2.addRow({
                                            DocEntry: self.BusinessTravel.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelRepaymentLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelRepaymentLines().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: selectedData.OpenAmount,
                                            BorrowDate: selectedData.CreateDate,
                                            BorrowReason: selectedData.Remarks,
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
                    self.deleteLineEvent2 = function () {
                        try {
                            var line = self.BusinessTravelLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView2.deleteRow();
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
                            self.BusinessTravelLineGridView3.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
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
                            var line = self.BusinessTravelLineGridView3.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            if (value !== "Share") {
                                self.BusinessTravel.ShareType("");
                                for (var a in self.BusinessTravel.BusinessTravelDividingLines()) {
                                    var businessTravelDividingLines = self.BusinessTravel.BusinessTravelDividingLines()[a];
                                    if (businessTravelDividingLines.UIStatus() !== "New") {
                                        businessTravelDividingLines.UIStatus("Delete");
                                        DeleteDataList3.push(businessTravelDividingLines);
                                        self.BusinessTravel.UIStatus("Modify");
                                    } else {
                                        self.BusinessTravel.BusinessTravelDividingLines.remove(businessTravelDividingLines);
                                    }
                                }
                                console.log(self.BusinessTravel.BusinessTravelDividingLines());
                            } else {
                                console.log("不需要清空分摊明细");
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(文件管理)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList4 = [];

                    //添加行
                    self.newLineEvent4 = function (obj, files) {
                        try {
                            self.BusinessTravelRequestLineGridView4.addRow({
                                DocEntry: self.BusinessTravel.DocEntry(),
                                CompanyId: "seajet",
                                LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelAttLines().concat(DeleteDataList4)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelAttLines().concat(DeleteDataList4)),
                                UploadDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                UploadUserId: app.user.userId(),
                                UploadUser: app.user.userName(),
                                Imgs: "",
                                ImgName: "",
                                UIStatus: "New",
                                ObjectType: "BusinessTravel"
                            });
                            if (self.BusinessTravel.UIStatus() === "Original")
                                self.BusinessTravel.UIStatus("Modify");
                            self.isSave(true);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    self.saveAttachmentLine = function () { }

                    //删除行
                    self.deleteLineEvent4 = function () {
                        try {
                            var line = self.BusinessTravelLineGridView4.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList4.push(line);
                                self.BusinessTravel.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.BusinessTravelLineGridView4.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //上传文件
                self.uploadComplatedEvent = function (line, fileObject) {
                    try {
                        var files = "";
                        line.Imgs(files + fileObject[0].filePath);
                        line.ImgName(files + fileObject[0].rawFileName);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.BusinessTravel.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/BusinessTravel/GetRecords", self.BusinessTravel.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };


                //分摊报销功能按钮
                {
                    self.EditText = ko.observable(0);
                    self.EditCount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.BusinessTravel.BusinessTravelDividingLines(), function (item, index) {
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
                                                                                var avgAmount = (self.BusinessTravel.ReimbursementAmount() / res.RecordCount).Digits2();
                                                                                var sumAvgAmount = 0.0;
                                                                                //自动添加行
                                                                                ko.utils.arrayForEach(res.data, function (item, index) {
                                                                                    if (res.RecordCount === (index + 1)) {
                                                                                        avgAmount = (self.BusinessTravel.ReimbursementAmount() - sumAvgAmount).Digits2();
                                                                                    }
                                                                                    self.BusinessTravelLineGridView3.addRow({
                                                                                        DocEntry: self.BusinessTravel.DocEntry(),
                                                                                        LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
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

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
                                    app.loading(true);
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

                                        var newLine = self.BusinessTravelLineGridView3.addRow({
                                            DocEntry: self.BusinessTravel.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.BusinessTravel.BusinessTravelDividingLines().concat(DeleteDataList3)),
                                            Count: parseFloat(line["数量"]) > 0 ? parseFloat(line["数量"]):1,
                                            Amount: parseFloat(line["金额"]),
                                            DocDate: (new Date(line["分摊日期"])).format("yyyy-MM-dd"),
                                            UIStatus: "New"
                                        });

                                        var InvOrganizationName = line["部门"];
                                        var EmployeeName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ];
                                        if (Common.Utilities.isEmpty(InvCompanyName) === false) {
                                            conditions.push({ FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: InvCompanyName, Relationship: "AND" });
                                        }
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


                //银行水单上传文件
                self.bankDebitUploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.BusinessTravel.Attachments(fileObject[0].filePath);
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

                ////财务记账
                //self.jouranlAccountEvent = function () {
                //    try {
                //        app.loading(true);
                //        var args = {
                //            modelForm: true,
                //            app: app,
                //            Method: "Search",
                //            BusinessObjectName: "JournalEntry",
                //            BusinessObjectType: JournalEntryViewModel,
                //            html: "Views/JournalEntry/JournalEntry.html",
                //            Models: null,
                //            baseObject: self.BusinessTravel,
                //            callback: function (value) {
                //                dataloading(value);
                //            }
                //        };
                //        Common.Utilities.show(args);
                //    } catch (e) {
                //        app.message(e);
                //    }
                //}

            }

            //漏斗事件
            {

                /////////////费用类型/////////////////////////////////////////////////////////
                {
                    //费用类型
                    self.selectCostTypeNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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
                                //{ FieldName: "Type", Operation: "EQUAL", ConditionValue: "F", Relationship: "AND" },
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

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions, arg1, arg2, arg3) {
                        try {
                            if (Common.Utilities.isEmpty(self.BusinessTravel.PaymentType())) {
                                app.message("请选择付款的方式");
                                return;
                            }
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.BusinessTravel.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.BusinessTravel.PaymentType() === "Company") {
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
                                    self.BusinessTravel.BankCode(selectedData.Code);
                                    self.BusinessTravel.BankName(selectedData.BankName);
                                    self.BusinessTravel.BankAccount(selectedData.Account);
                                    self.BusinessTravel.CommiessionCurrency(selectedData.Currency);
                                    self.BusinessTravel.VoucherNo(selectedData.VoucherRoleO);
                                    self.BusinessTravel.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.BusinessTravel.BankCode(null);
                                        self.BusinessTravel.BankName(null);
                                        self.BusinessTravel.BankAccount(null);
                                        self.BusinessTravel.CommiessionCurrency(null);
                                        self.BusinessTravel.VoucherNo(null);
                                        self.BusinessTravel.PayDate(null);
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

                            if (Common.Utilities.isEmpty(self.BusinessTravel.PaymentType())) {
                                self.BusinessTravel.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.BusinessTravel.BankCode(null);
                                self.BusinessTravel.BankName(null);
                                self.BusinessTravel.BankAccount(null);
                                self.BusinessTravel.CommiessionCurrency(null);
                                self.BusinessTravel.VoucherNo(null);
                                self.BusinessTravel.PayDate(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.BusinessTravel.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.BusinessTravel.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.BusinessTravel.PaymentType() === "Company") {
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
                                    self.BusinessTravel.BankCode(response.data[0].Code);
                                    self.BusinessTravel.BankName(response.data[0].BankName);
                                    self.BusinessTravel.BankAccount(response.data[0].Account);
                                    self.BusinessTravel.CommiessionCurrency(response.data[0].Currency);
                                    self.BusinessTravel.VoucherNo(response.data[0].VoucherRoleO);
                                    self.BusinessTravel.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.BusinessTravel.BankCode(null);
                                self.BusinessTravel.BankName(null);
                                self.BusinessTravel.BankAccount(null);
                                self.BusinessTravel.CommiessionCurrency(null);
                                self.BusinessTravel.VoucherNo(null);
                                self.BusinessTravel.PayDate(null);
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
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },

                            ];
                            if (self.BusinessTravel.ReimbursementType() === 'Person') {
                                conds.push({ FieldName: "IsPrivate", Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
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

                    /////////////报销类型/////////////////////////////////////////////////////////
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
                                    title: "报销类型",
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
                                    } else {
                                        self.selectedReimbursementTypeNameEvent(line, conditions);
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
                                            { name: "Name", description: "名称", width: 100 },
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
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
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

        };
        return BusinessTravelViewModel;
    });

require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel"
    }
});
define(['Enumerator', 'ReimbursementRequestModel'],
    function (Enumerator, ReimbursementRequestModel) {
        var ReimbursementRequestViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ReimbursementRequestInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new ReimbursementRequestModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);
            //分摊明细是否可编辑
            self.isEdit = ko.observable(false);
            

            //所属部门
            self.IOOrderDisable = ko.observable(true);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //收款核销
            self.ReimbursementRequest = new myModel.ReimbursementRequest({});

            //列表1【报销明细】
            self.ReimbursementRequestLineGridView = new MagicBox.GridView();
            //列表2【冲销明细】
            self.ReimbursementRequestLineGridView2 = new MagicBox.GridView();
            //列表3【分摊明细】
            self.ReimbursementRequestLineGridView3 = new MagicBox.GridView();
            //列表4【冲预付款子表】
            self.ReimbursementRequestLineGridView4 = new MagicBox.GridView();
            //列表4【冲收款子表】
            self.ReimbursementRequestLineGridView5 = new MagicBox.GridView();
            //列表【文件管理】
            self.ReimbursementRequestLineGridView6 = new MagicBox.GridView();
            //列表7【冲应付明细】
            self.ReimbursementRequestLineGridView7 = new MagicBox.GridView();
            //列表8【冲预收明细】
            self.ReimbursementRequestLineGridView8 = new MagicBox.GridView();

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
                //冲销明细--借款
                writeOffBorrowTotal: ko.observable(0),
                //还款金额
                writeOffAmountTotal: ko.observable(0),
                //冲销明细--预付款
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
            var borrowBalanceflagData = ko.observable(false);
            var prepayBalanceflagData = ko.observable(false);
            var collectBalanceflagData = ko.observable(false);
            var accountsPayableBalanceflagData = ko.observable(false);
            var advanceReceiveBalanceflagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView1 初始化【报销明细】
                        self.ReimbursementRequestLineGridView.initializer({
                            objectName: "ReimbursementRequestLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestLine,
                            models: self.ReimbursementRequest.ReimbursementRequestLines,
                        });

                        //gridView2 初始化【冲销明细】
                        self.ReimbursementRequestLineGridView2.initializer({
                            objectName: "ReimbursementRequestLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestRepaymentLine,
                            models: self.ReimbursementRequest.ReimbursementRequestRepaymentLines,
                        });

                        //gridView3 初始化【分摊明细】
                        self.ReimbursementRequestLineGridView3.initializer({
                            objectName: "ReimbursementRequestLineGridView3",
                            tableId: self.modelId + "-gridview3",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestDividingLine,
                            models: self.ReimbursementRequest.ReimbursementRequestDividingLines,
                        });

                        //gridView4 初始化【冲预付款】
                        self.ReimbursementRequestLineGridView4.initializer({
                            objectName: "ReimbursementRequestLineGridView4",
                            tableId: self.modelId + "-gridview4",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestPrepaymentLine,
                            models: self.ReimbursementRequest.ReimbursementRequestPrepaymentLines,
                        });
                        //gridView5 初始化【冲收款】
                        self.ReimbursementRequestLineGridView5.initializer({
                            objectName: "ReimbursementRequestLineGridView5",
                            tableId: self.modelId + "-gridview5",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestCollectionLine,
                            models: self.ReimbursementRequest.ReimbursementRequestCollectionLines,
                        });

                        //gridView6 初始化【文件管理】
                        self.ReimbursementRequestLineGridView6.initializer({
                            objectName: "ReimbursementRequestLineGridView6",
                            tableId: self.modelId + "-gridview6",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestAttLine,
                            models: self.ReimbursementRequest.ReimbursementRequestAttLines,
                        });

                        //gridView7 初始化【冲应付明细】
                        self.ReimbursementRequestLineGridView7.initializer({
                            objectName: "ReimbursementRequestLineGridView7",
                            tableId: self.modelId + "-gridview7",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestAccountsPayableLine,
                            models: self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines,
                        });

                        //gridView8 初始化【冲预收明细】
                        self.ReimbursementRequestLineGridView8.initializer({
                            objectName: "ReimbursementRequestLineGridView8",
                            tableId: self.modelId + "-gridview8",
                            isNavigator: false,
                            model: myModel.ReimbursementRequestAdvanceReceiveLine,
                            models: self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines,
                        });

                    }

                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);
                                    OpenPrepay(self.ReimbursementRequest.InvCompanyId(), self.ReimbursementRequest.BPCode());
                                    OpenBorrow(self.ReimbursementRequest.CreatorId());
                                    OpenAccountsPayable(self.ReimbursementRequest.CreatorId());
                                    OpenReceive(self.ReimbursementRequest.InvCompanyId());
                                    borrowBalanceflagData(true);
                                    prepayBalanceflagData(true);
                                    accountsPayableBalanceflagData(true);
                                    advanceReceiveBalanceflagData(true);
                                    flagData(true);
                                }
                                break;
                            case "CreateNewRequest"://系统数据直接创建新订单
                                {
                                    CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);
                                    self.ReimbursementRequest.Remarks(options.baseObject.RemarksText);
                                    self.ReimbursementRequest.OperatingRemarks(options.baseObject.detailRemark);
                                    if (options.baseObject.FromType === "Common") {
                                        self.ReimbursementRequest.ReimbursementType("Share");
                                        self.ReimbursementRequest.ShareType("Part");

                                    }
                                    if (options.baseObject.FromType === "Private") {
                                        self.ReimbursementRequest.ReimbursementType("Person");
                                        self.ReimbursementRequest.EmployeePersonId(options.baseObject.BelongUsers.EmployeeId);
                                        self.ReimbursementRequest.EmployeePersonName(options.baseObject.BelongUsers.EmployeeName);
                                        //self.ReimbursementRequest.OperatingRemarks(options.baseObject.RemarksText);
                                    }
                                    self.ReimbursementRequest.CostTypeCode(options.baseObject.Data[0].CostTypeCode);
                                    self.ReimbursementRequest.CostTypeName(options.baseObject.Data[0].CostTypeName);
                                    self.ReimbursementRequest.CostTypeType(options.baseObject.Type);
                                    self.ReimbursementRequest.InvDate(options.baseObject.RqDate);
                                    self.ReimbursementRequest.InvCompanyId(options.baseObject.InvComCode);
                                    self.ReimbursementRequest.InvCompanyName(options.baseObject.InvComName);
                                    self.ReimbursementRequest.PayType("ToBank");
                                    self.ReimbursementRequestLineGridView.addRow({
                                        DocEntry: self.ReimbursementRequest.DocEntry(),
                                        LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                        Currency: "CNY",
                                        Count: 1,
                                        VatCode: "22",
                                        VatName: "不开发票",
                                        ReimbursementTypeName: options.baseObject.Data[0].ReimbursementTypeName,
                                        ReimbursementTypeCode: options.baseObject.Data[0].ReimbursementTypeCode,
                                        UIStatus: "New"
                                    });

                                    var RqTotalAmount = 0;
                                    ko.utils.arrayForEach(options.baseObject.Data, function (item, index) {
                                        var totalAmount = 0;
                                        for (var _item in item["Data"]) {
                                            totalAmount += parseFloat(item["Data"][_item]);
                                        }

                                        RqTotalAmount += totalAmount;
                                        if (options.baseObject.FromType === "Common") {
                                            self.ReimbursementRequestLineGridView3.addRow({
                                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                InvCompanyCode: app.user.company(),
                                                InvCompanyName: app.user.companyname(),
                                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                                Amount: totalAmount,
                                                Count: 1,
                                                EmployeeId: item["工号"],
                                                EmployeeName: item["员工"],
                                                InvOrganizationCode: item["部门"],
                                                InvOrganizationName: item["部门名称"],
                                                UIStatus: "New"
                                            });
                                        }
                                        if (options.baseObject.FromType === "Private") {
                                            let strRemark = item["员工"] + ":" + totalAmount + "   ,";
                                            strRemark = strRemark.toString().substr(0, strRemark.length - 1);
                                            console.log(strRemark);
                                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.OperatingRemarks())) {
                                                strRemark = "   " + strRemark;
                                            } else {
                                                strRemark = self.ReimbursementRequest.OperatingRemarks() + "   " + strRemark;
                                            }
                                            self.ReimbursementRequest.OperatingRemarks(strRemark);
                                        }
                                    });

                                    app.loading(false);
                                    //return false;

                                    self.ReimbursementRequest.ReimbursementRequestLines()[0].Amount(RqTotalAmount.toFixed(2));
                                    if (options.baseObject.FromType === "Common") {
                                        /*加载默认所属部门*/
                                        var cri = {
                                            type: "Search",
                                            Parameter: {
                                                Conditions: [
                                                    { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                                                ]
                                            }
                                        };
                                        var DefaultOrgInfo = Common.Utilities.ajaxAsync("api/Initialize/GetInitialize", cri);
                                        if (DefaultOrgInfo.RecordCount > 0) {
                                            self.ReimbursementRequest.InvOrganizationCode(DefaultOrgInfo.data[0].SRDefaultOrgCode);
                                            self.ReimbursementRequest.InvOrganizationName(DefaultOrgInfo.data[0].OrganizationName);
                                        }
                                    }
                                    if (options.baseObject.FromType === "Private") {
                                        self.ReimbursementRequest.InvOrganizationCode(options.baseObject.BelongUsers.OrganizationCode);
                                        self.ReimbursementRequest.InvOrganizationName(options.baseObject.BelongUsers.Name);
                                    }
                                    borrowBalanceflagData(true);
                                    prepayBalanceflagData(true);
                                    collectBalanceflagData(true);
                                    accountsPayableBalanceflagData(true);
                                    advanceReceiveBalanceflagData(true);
                                    flagData(true);
                                }
                                break;
                            default:// case "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }

                    }



                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ReimbursementRequestLineGridView.loading();
                        var State2 = self.ReimbursementRequestLineGridView2.loading();
                        var State3 = self.ReimbursementRequestLineGridView3.loading();
                        var State4 = self.ReimbursementRequestLineGridView4.loading();
                        var State5 = self.ReimbursementRequestLineGridView5.loading();
                        var State6 = self.ReimbursementRequestLineGridView6.loading();
                        var State7 = self.ReimbursementRequestLineGridView7.loading();
                        var State8 = self.ReimbursementRequestLineGridView8.loading();
                        if (flagData() === true && borrowBalanceflagData() === true && prepayBalanceflagData() === true && accountsPayableBalanceflagData() === true && State === false && State2 === false
                            && State3 === false && State4 === false && State5 === false && State6 === false && State7 === false && State8 === false) {
                            if ((self.ReimbursementRequest.Canceled() === "Yes"//单据已取消
                                || self.ReimbursementRequest.DocStatus() === "Close"//单据已关闭
                                //|| self.ReimbursementRequest.FinalState() === 'Finish'//单据完结
                                || (self.ReimbursementRequest.DocStatus() === "Open"
                                    && self.ReimbursementRequest.Approve() === "Yes"
                                    && self.ReimbursementRequest.ApproveStatus() !== 'Rejected')
                                || (self.ReimbursementRequest.UIStatus() !== "New"
                                    && self.ReimbursementRequest.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) && self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            }
                            //只要单据完结，都不可以修改
                            else if (self.ReimbursementRequest.FinalState() === 'Finish') {
                                self.OrderDisable(true);
                            }
                            else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager" || app.user.userId() === 28 //谷总可见
                                || (self.ReimbursementRequest.CreatorId() !== undefined && self.ReimbursementRequest.CreatorId().toString() === app.user.userId())
                                || self.baseFrom() === "approveNote"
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
                       //费用类型为固定资产，分摊明细不允许编辑
                        if ( self.ReimbursementRequest.CostTypeCode() === 'GDZCTX1' ||
                            self.ReimbursementRequest.CostTypeCode() === 'GDZCTX2' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX3') {
                            self.isEdit(true);
                        }
                    });

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    {
                        //总计金额
                        ko.computed(function () {
                            OpenPrepay(self.ReimbursementRequest.InvCompanyId(), self.ReimbursementRequest.BPCode());
                            OpenCollect(self.ReimbursementRequest.InvCompanyId());
                            OpenReceive(self.ReimbursementRequest.InvCompanyId());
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
                            for (var i in self.ReimbursementRequest.ReimbursementRequestLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.costAmountTotal((self.sum.costAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                    self.sum.AmountBeforeVatTotal((self.sum.AmountBeforeVatTotal() + Common.Convert.ToDouble(line.AmountBeforeVat())).Digits2());
                                    self.sum.AmountVatTotal((self.sum.AmountVatTotal() + Common.Convert.ToDouble(line.AmountVat())).Digits2());
                                    self.sum.costQtyTotal((self.sum.costQtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    //如果税率和金额不为空，计算不含税金额和税额
                                    if (!Common.Utilities.isEmpty(line.Amount()) && !Common.Utilities.isEmpty(line.VatRate())) {
                                        line.AmountVat(Common.Convert.ToDouble(line.Amount() - line.Amount() / (1 + line.VatRate())).Digits2());
                                        line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() / (1 + line.VatRate())).Digits2());
                                    }
                                }
                            }

                            //分摊明细
                            for (var i in self.ReimbursementRequest.ReimbursementRequestDividingLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestDividingLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            //行合计
                            self.lineTotal("");
                            self.lineTotal("行合计：" + self.sum.qtyTotal());


                            //冲销明细
                            for (var i in self.ReimbursementRequest.ReimbursementRequestRepaymentLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffBorrowTotal((self.sum.writeOffBorrowTotal() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAmountTotal((self.sum.writeOffAmountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲预付款
                            for (var i in self.ReimbursementRequest.ReimbursementRequestPrepaymentLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestPrepaymentLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffPrepayment((self.sum.writeOffPrepayment() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffPrepaymentTotal((self.sum.writeOffPrepaymentTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲收款
                            for (var j in self.ReimbursementRequest.ReimbursementRequestCollectionLines()) {
                                var item = self.ReimbursementRequest.ReimbursementRequestCollectionLines()[j];
                                if (item.UIStatus() !== "Delete") {
                                    self.sum.writeOffCollection((self.sum.writeOffCollection() + Common.Convert.ToDouble(item.TotalAmount())).Digits2());
                                    self.sum.writeOffCollectionTotal((self.sum.writeOffCollectionTotal() + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            }

                            //冲应付明细
                            for (var i in self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines()) {
                                var line = self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAccountsPayable((self.sum.writeOffAccountsPayable() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAccountsPayableTotal((self.sum.writeOffAccountsPayableTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }

                            //冲预收款
                            for (var j in self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines()) {
                                var item = self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines()[j];
                                if (item.UIStatus() !== "Delete") {
                                    self.sum.writeOffAdvanceReceive((self.sum.writeOffAdvanceReceive() + Common.Convert.ToDouble(item.TotalAmount())).Digits2());
                                    self.sum.writeOffAdvanceReceiveTotal((self.sum.writeOffAdvanceReceiveTotal() + Common.Convert.ToDouble(item.Amount())).Digits2());
                                }
                            }

                            //记录状态
                            var uiStatus = self.ReimbursementRequest.UIStatus();
                            var status = self.ReimbursementRequest.Status();

                            self.ReimbursementRequest.ReimbursementAmount(self.sum.costAmountTotal().Digits2());
                            self.ReimbursementRequest.WriteOffAmount((self.sum.writeOffAmountTotal() + self.sum.writeOffPrepaymentTotal()).Digits2());
                            self.ReimbursementRequest.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() - self.sum.writeOffPrepaymentTotal()).Digits2());

                            //回写状态
                            self.ReimbursementRequest.UIStatus(uiStatus);
                            self.ReimbursementRequest.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO

                    ////监听
                    //{
                    //    self.ReimbursementRequest.ShareType.subscribe(function (newValue) {
                    //        if (flagData()) {
                    //            self.changeShareType();
                    //        }
                    //    }, self.ReimbursementRequest.ShareType);
                    //}
                }
                catch (e) {
                    app.message(e);
                }
            };

            var OpenBorrow = function (val) {
                var Creator = val.toString();
                //获取借款余额
                Common.Utilities.ajax("api/Borrow/GetBorrowBalance", Creator, function (response) {
                    self.borrowBalance(response.data);
                    borrowBalanceflagData(true);
                }, function (error) {
                    app.message(error);
                });
            }

            var OpenPrepay = function (val1, val2) {
                if (!Common.Utilities.isEmpty(val1) && !Common.Utilities.isEmpty(val2)) {
                    //获取预付款余额
                    Common.Utilities.ajax("api/PePrePayment/GetPrepayBalance", JSON.stringify({ "InvCompanyId": val1, "BPCode": val2 }), function (response) {
                        self.prepayBalance(response.data);
                        prepayBalanceflagData(true);
                    }, function (error) {
                        app.message(error);
                    });
                } else {
                    prepayBalanceflagData(true);
                    return;
                }

            }
            var OpenCollect = function (val1) {
                if (!Common.Utilities.isEmpty(val1)) {
                    //获取收款余额
                    Common.Utilities.ajax("api/Collection/GetCollectBalance", JSON.stringify({ "InvCompanyId": val1 }), function (response) {
                        self.collectBalance(response.data);
                        collectBalanceflagData(true);
                    }, function (error) {
                        app.message(error);
                    });
                } else {
                    collectBalanceflagData(true);
                    return;
                }

            }

            var OpenAccountsPayable = function (val) {
                var Creator = val.toString();
                //获取余额
                Common.Utilities.ajax("api/AccountsPayable/GetAccountsPayableBalance", Creator, function (response) {
                    self.accountsPayableBalance(response.data);
                    accountsPayableBalanceflagData(true);
                }, function (error) {
                    app.message(error);
                });
            }
            var OpenReceive = function (val1) {
                if (!Common.Utilities.isEmpty(val1)) {
                    //获取收款余额
                    Common.Utilities.ajax("api/AdvanceReceive/GetReceiveBalance", JSON.stringify({ "InvCompanyId": val1 }), function (response) {
                        self.advanceReceiveBalance(response.data);
                        advanceReceiveBalanceflagData(true);
                    }, function (error) {
                        app.message(error);
                    });
                } else {
                    advanceReceiveBalanceflagData(true);
                    return;
                }

            }

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/ReimbursementRequest/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        OpenBorrow(response.data[0].CreatorId);
                        OpenPrepay(response.data[0].InvCompanyId, response.data[0].BPCode);
                        OpenCollect(response.data[0].InvCompanyId);
                        OpenAccountsPayable(response.data[0].CreatorId);
                        OpenReceive(response.data[0].InvCompanyId);
                        Common.Utilities.InitNewObject(myModel.ReimbursementRequest, response.data[0], self.ReimbursementRequest);
                        //费用类型为固定资产，分摊明细不允许编辑
                        if (self.ReimbursementRequest.CostTypeCode() === 'GDZCTX1' ||
                            self.ReimbursementRequest.CostTypeCode() === 'GDZCTX2' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX3') {
                            self.isEdit(true);
                        }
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
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ReimbursementRequestClose(args);
                        }
                    });
                }
                else {
                    app.ReimbursementRequestClose(args);
                }
            };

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

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.InvDate((new Date()).format("yyyy-MM"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.OrganizationCode(app.user.organization());
                bindUIModel.OrganizationName(app.user.organizationname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());

            };

            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.ReimbursementRequest.Canceled("Yes");
                                self.ReimbursementRequest.UIStatus("Modify");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //保存前验证
                        {
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.ReimbursementRequest.Amount() > 0) {
                                if (Common.Utilities.isEmpty(self.ReimbursementRequest.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }

                            if (self.ReimbursementRequest.CostTypeType() === "Car") {
                                if (Common.Utilities.isEmpty(self.ReimbursementRequest.VehicleCode())) {
                                    app.message("请选择费用车辆");
                                    return false;
                                }
                            }
                            if (self.ReimbursementRequest.CostTypeType() === 'Salary' || self.ReimbursementRequest.CostTypeType() === 'A') {
                                if (Common.Utilities.isEmpty(self.ReimbursementRequest.InvDate())) {
                                    app.message("请选择月份");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.ReimbursementRequest.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            //if (Common.Utilities.isEmpty(self.ReimbursementRequest.InvOrganizationCode())) {
                            //    app.message("请选择所属部门");
                            //    return false;
                            //}

                            if (self.ReimbursementRequest.ReimbursementRequestLines().length <= 0) {
                                app.message("请添加报销明细");
                                return false;
                            }
                            //验证如果报销类型是固定资产，报销明细只允许录入一条
                            if (self.ReimbursementRequest.CostTypeCode() === 'GDZC' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX1' ||
                                self.ReimbursementRequest.CostTypeCode() === 'GDZCTX2' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX3') {
                                if (self.ReimbursementRequest.ReimbursementRequestLines().length > 1 && self.ReimbursementRequest.UIStatus() === "New") {//如果是折旧运行过来的报销申请，不走这个验证，点添加进入的报销申请走这个验证
                                    app.message("费用类型为固定资产，报销明细只允许录入一条！");
                                    return false;
                                }
                            }

                            if (self.ReimbursementRequest.ReimbursementType() === "Share") {
                                //费用类型，包含固定资产摊销字样的，分摊都可以为空
                                if (self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX1' && self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX2' && self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX3') {
                                    if (self.ReimbursementRequest.ReimbursementRequestDividingLines().length <= 0) {
                                        app.message("请添加分摊明细");
                                        return false;
                                    }
                                }
                            }
                            if (self.ReimbursementRequest.ReimbursementType() === "Person") {//是私人费用，私人费用姓名不可为空
                                if (Common.Utilities.isEmpty(self.ReimbursementRequest.EmployeePersonId())) {
                                    app.message("请选择私人费用人名");
                                    return false;
                                }
                            }
                            if (!Common.Utilities.isEmpty(self.ReimbursementRequest.ShareType())) {
                                //费用类型，包含固定资产摊销字样的，分摊都可以为空
                                if (self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX1' && self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX2' && self.ReimbursementRequest.CostTypeCode() !== 'GDZCTX3') {
                                    if (self.ReimbursementRequest.ReimbursementRequestDividingLines().length <= 0) {
                                        app.message("请添加分摊明细");
                                        return false;
                                    }
                                }
                            }
                            if (self.ReimbursementRequest.IsRepaymentBorrow() === "Yes") {
                                if (self.ReimbursementRequest.ReimbursementRequestRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }
                            if (self.ReimbursementRequest.IsRepaymentAccountsPayable() === "Yes") {
                                if (self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines().length <= 0) {
                                    app.message("请添加冲应付款明细");
                                    return false;
                                }
                            }
                            if (self.ReimbursementRequest.IsRepaymentPrepay() === "Yes") {
                                if (self.ReimbursementRequest.ReimbursementRequestPrepaymentLines().length <= 0) {
                                    app.message("请添加冲预付款明细");
                                    return false;
                                }
                            }
                            //if (self.ReimbursementRequest.IsRepaymentCollect() === "Yes") {
                            //    if (self.ReimbursementRequest.ReimbursementType() !== "Internal") {
                            //        app.message("报销类型是内部往来费用，才允许存在需支付单据");
                            //        return false;
                            //    }
                            //}
                            if (self.ReimbursementRequest.IsRepaymentCollect() === "Yes") {
                                if (self.ReimbursementRequest.ReimbursementRequestCollectionLines().length <= 0) {
                                    app.message("请添加冲收款明细");
                                    return false;
                                }
                            }

                        }
                        //验证明细内容-报销明细
                        {
                            var isNull = false;
                            $.each(self.ReimbursementRequest.ReimbursementRequestLines(), function (index, data) {
                                //if (Common.Utilities.isEmpty(data.ReimbursementTypeCode())) {
                                //    app.message("费用明细,第" + (index + 1) + "行，请选择费用名称");
                                //    isNull = true;
                                //    return false;
                                //}
                                //验证如果报销类型是固定资产，报销明细必须录入固定资产名称
                                if (self.ReimbursementRequest.CostTypeCode() === 'GDZC' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX1' ||
                                    self.ReimbursementRequest.CostTypeCode() === 'GDZCTX2' || self.ReimbursementRequest.CostTypeCode() === 'GDZCTX3') {
                                    if (Common.Utilities.isEmpty(data.AssetName())) {
                                        app.message("费用明细,第" + (index + 1) + "行，请录入固定资产名称");
                                        isNull = true;
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("费用明细,第" + (index + 1) + "行，请输入金额");
                                    isNull = true;
                                    return false;
                                }
                                //费用类型是公积金,年终奖金,，社保，薪酬费用，绩效提成,健身房费用的，不需要验证发票号必填 by lucy ivy
                                if (self.ReimbursementRequest.CostTypeCode() !== "GJJFY" && self.ReimbursementRequest.CostTypeCode() !== "NZJJ"
                                    && self.ReimbursementRequest.CostTypeCode() !== "SBFY" && self.ReimbursementRequest.CostTypeCode() !== "XCFY"
                                    && self.ReimbursementRequest.CostTypeCode() !== "JXTC" && self.ReimbursementRequest.CostTypeCode() !== "JSFFY"
                                ) {
                                    if (Common.Utilities.isEmpty(self.ReimbursementRequest.IsWaitInvoice()) || self.ReimbursementRequest.IsWaitInvoice() === 'No') {
                                        if (Common.Utilities.isEmpty(data.VatName())) {
                                            app.message("费用明细,第" + (index + 1) + "行，请选择发票类型");
                                            isNull = true;
                                            return false;
                                        }
                                        if (Common.Utilities.isEmpty(data.VatCode()) === false && data.VatCode() !== "22" && data.VatCode() !== "1") {
                                            //if (Common.Utilities.isEmpty(data.InvoiceCode())) {
                                            //    app.message("费用明细,第" + (index + 1) + "行，请填写发票代码");
                                            //    isNull = true;
                                            //    return false;
                                            //}
                                            if (Common.Utilities.isEmpty(data.InvoiceNo())) {
                                                app.message("费用明细,第" + (index + 1) + "行，请填写发票号");
                                                isNull = true;
                                                return false;
                                            }
                                            if (self.ReimbursementRequest.InvCompanyName() !== data.InvoiceTitle()) {
                                                app.message("费用明细,第" + (index + 1) + "行，发票抬头与记账公司不一致，请检查！");
                                                isNull = true;
                                                return false;
                                            }

                                        }
                                    }
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-冲销明细
                        {
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestRepaymentLines(), function (data, index) {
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

                        //验证明细内容-冲应付明细
                        {
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲销明细,第" + (index + 1) + "行，请选择应付款单据");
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
                        //验证明细内容-冲预付款
                        {
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestPrepaymentLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲预付款,第" + (index + 1) + "行，请选择预付款单据");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("冲预付款,第" + (index + 1) + "行，请输入冲预付款金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-收款
                        {
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestCollectionLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲收款,第" + (index + 1) + "行，请选择收款单据");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("冲收款,第" + (index + 1) + "行，请输入冲收款金额");
                                    isNull = true;
                                    return false;
                                }
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证明细内容-预收款
                        {
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines(), function (data, index) {
                                if (Common.Utilities.isEmpty(data.BaseEntry())) {
                                    app.message("冲预收款,第" + (index + 1) + "行，请选择预收款单据");
                                    isNull = true;
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(data.Amount())) {
                                    app.message("冲预收款,第" + (index + 1) + "行，请输入冲预收款金额");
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
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (data, index) {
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
                        if ((self.ReimbursementRequest.ReimbursementAmount() - self.ReimbursementRequest.WriteOffAmount()).Digits2() !== self.ReimbursementRequest.Amount().Digits2()) {
                            app.message("报销金额 - 冲销金额 ！= 需支付金额");
                            return false;
                        }
                        //正确的：需支付金额 > 收款总金额
                        if (self.ReimbursementRequest.Amount().Digits2() < self.sum.writeOffCollectionTotal() && self.ReimbursementRequest.IsRepaymentCollect() === "Yes") {
                            app.message("需支付金额不能小于冲收款总金额");
                            return false;
                        }
                        if (self.ReimbursementRequest.ReimbursementAmount().Digits2() < self.sum.writeOffAccountsPayableTotal().Digits2() && self.ReimbursementRequest.IsRepaymentAccountsPayable() === "Yes") {
                            app.message("冲应付款本次核销金额不能大于报销金额");
                            return false;
                        }
                        //验证明细表格是否有其他（费用名称）
                        {
                            var ReimbursementType = "";
                            var ReimbursementTypeName = "";
                            ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestLines(), function (item, index) {
                                if (index === 0) {
                                    ReimbursementType = item.ReimbursementTypeCode();
                                    ReimbursementTypeName = item.ReimbursementTypeName();
                                }
                                if (ReimbursementType !== item.ReimbursementTypeCode()) {
                                    item.ReimbursementTypeCode(ReimbursementType);
                                    item.ReimbursementTypeName(ReimbursementTypeName)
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
                        //验证是否勾选后补发票并进行提示
                        if (self.ReimbursementRequest.IsWaitInvoice() === 'Yes') {
                            app.message("如本月内无法取得发票，请填写“预付款申请”，待取得发票后在填写“报销申请”冲抵预付款,是否继续？", "YesNo", function (result) {
                                if (result) {
                                    self.DoSave();
                                } else {
                                    app.loading(false);
                                    return false;
                                }
                            });
                        } else {
                            self.DoSave();
                        }

                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开详情
                self.openPreDetail = function (value) {
                    try {
                        //ToDo
                        app.loading(true);
                        var BaseObj = ko.observable();
                        BaseObj.DocEntry = ko.observable();
                        BaseObj.DocEntry(value.BaseEntry());
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "PePrePayment",
                            BusinessObjectType: requirejs("PePrePaymentViewModel"),
                            html: "Views/PePrePayment/PePrePayment.html",
                            baseObject: BaseObj
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };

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



                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestRepaymentLines().push(line);
                    });
                    //DeleteDataList3.forEach(function (line) {
                    //    self.ReimbursementRequest.ReimbursementRequestDividingLines().push(line);
                    //});
                    DeleteDataList4.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestPrepaymentLines().push(line);
                    });
                    DeleteDataList5.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestCollectionLines().push(line);
                    });
                    DeleteDataList6.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestAttLines().push(line);
                    });
                    DeleteDataList7.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines().push(line);
                    });
                    DeleteDataList8.forEach(function (line) {
                        self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines().push(line);
                    });
                    if (self.ReimbursementRequest.UIStatus() !== "New") {
                        self.ReimbursementRequest.UIStatus("Modify");
                    }
                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/ReimbursementRequest/ApproveingSave";
                    } else {
                        saveUrl = "api/ReimbursementRequest/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.ReimbursementRequest),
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
                                    if (self.baseFrom() !== "approveNote") {
                                        options.Models.splice(0, 0, new myModel.ReimbursementRequest(response.data));
                                    }
                                    if (options.callback) {
                                        options.callback(response.data.DocEntry);
                                    }
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                DeleteDataList = [];
                                DeleteDataList2 = [];
                                //DeleteDataList3 = [];
                                DeleteDataList4 = [];
                                DeleteDataList5 = [];
                                DeleteDataList6 = [];
                                DeleteDataList7 = [];
                                DeleteDataList8 = [];
                                self.selectedList = ko.observableArray();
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.ReimbursementRequest.Approve("Yes");
                        self.ReimbursementRequest.ApproveStatus("Pending");
                        self.ReimbursementRequest.ApprovalCount(Common.Convert.ToInt(self.ReimbursementRequest.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.ReimbursementRequest, "", self.ReimbursementRequest);
                    } catch (e) {
                        app.message(e);
                    }
                };


                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            if (Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)) <= 1) {
                                self.ReimbursementRequestLineGridView.addRow({
                                    DocEntry: self.ReimbursementRequest.DocEntry(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                    Currency: "CNY",
                                    Count: 1,
                                    UIStatus: "New",
                                    ObjectType: "ReimbursementRequest"
                                });
                            } else if (Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)) > 1) {
                                self.ReimbursementRequestLineGridView.addRow({
                                    DocEntry: self.ReimbursementRequest.DocEntry(),
                                    LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestLines().concat(DeleteDataList)),
                                    ReimbursementTypeCode: self.ReimbursementRequest.ReimbursementRequestLines()[0].ReimbursementTypeCode(),
                                    ReimbursementTypeName: self.ReimbursementRequest.ReimbursementRequestLines()[0].ReimbursementTypeName(),
                                    Currency: "CNY",
                                    Count: 1,
                                    UIStatus: "New",
                                    ObjectType: "ReimbursementRequest"
                                });
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.ReimbursementRequestLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView.deleteRow();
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

                            var Creator = self.ReimbursementRequest.CreatorId();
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
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {

                                        var amount = 0;
                                        if (self.ReimbursementRequest.ReimbursementAmount() <= selectedData.OpenAmount && self.ReimbursementRequest.ReimbursementRequestLines().length === 0) {
                                            amount = self.ReimbursementRequest.ReimbursementAmount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() > selectedData.OpenAmount) {
                                                amount = selectedData.OpenAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() <= selectedData.OpenAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementRequestLineGridView2.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestRepaymentLines().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: amount,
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
                            var line = self.ReimbursementRequestLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView2.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(冲销明细)添加行删除行处理---预付款
                {
                    //被删除行的集合
                    var DeleteDataList4 = [];

                    //添加行
                    self.newLineEvent4 = function () {

                        //记账公司和收款公司都相同时才能调出需冲销的预付款单”
                        var handlingMethod = function (result) {
                            if (result) {
                                try {
                                    var InvCompanyId = self.ReimbursementRequest.InvCompanyId();
                                    var BPCode = self.ReimbursementRequest.BPCode();
                                    var conds = [
                                        { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" },
                                        { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: BPCode, Relationship: "AND" },
                                        { FieldName: "Canceled", Operation: "NOT_EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    ];
                                    var args = {
                                        url: "api/PePrePayment/GetOpenPrepayList",
                                        isSingle: false,
                                        title: "未清的预付款单",
                                        searchField: "预付款单号(财务)",
                                        primaryKey: "DocEntry",
                                        init: {
                                            fields: [
                                                { name: "BaseEntry", description: "预付款申请单编号", width: 120 },
                                                { name: "DocNum", description: "预付款单号(财务)", width: 120 },
                                                { name: "CreateDate", description: "付款日期", width: 80 },
                                                { name: "Amount", description: "预付款金额", width: 100 },
                                                { name: "OpenCollAmount", description: "未核销金额", width: 100 },
                                                { name: "Creator", description: "创建人", width: 60 },
                                                { name: "Remarks", description: "付款用途", width: 100 },
                                                { name: "VoucherNo", description: "凭证号", width: 60 },
                                                { name: "OtherTip", description: "其他提示", width: 100 },
                                            ]
                                        },
                                        model: function (entity) {
                                            var myself = this;
                                            myself.Choosed = ko.observable(false);
                                            myself.ObjectType = ko.observable(entity.ObjectType);
                                            myself.DocEntry = ko.observable(entity.DocEntry);
                                            myself.DocNum = ko.observable(entity.DocNum);
                                            myself.BaseEntry = ko.observable(entity.BaseEntry);
                                            myself.CreateDate = ko.observable(entity.CreateDate);
                                            myself.Amount = ko.observable(entity.Amount);
                                            myself.OpenCollAmount = ko.observable(entity.OpenCollAmount);
                                            myself.Creator = ko.observable(entity.Creator);
                                            myself.Remarks = ko.observable(entity.Remarks);
                                            myself.VoucherNo = ko.observable(entity.VoucherNo);
                                            myself.OtherTip = ko.observable(entity.OtherTip);
                                        },
                                        searchCriteria: {
                                            LoadChildren: "NoLoad",
                                            Conditions: conds
                                        },
                                        selectedCallBack: function (selectedDatas) {
                                            selectedDatas.forEach(function (selectedData) {
                                                console.log(selectedData);
                                                var amount = 0;
                                                if (self.ReimbursementRequest.ReimbursementAmount() <= selectedData.OpenCollAmount && self.ReimbursementRequest.ReimbursementRequestPrepaymentLines().length === 0) {
                                                    amount = self.ReimbursementRequest.ReimbursementAmount();
                                                } else {
                                                    if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() > selectedData.OpenCollAmount) {
                                                        amount = selectedData.OpenCollAmount;
                                                    } else if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() <= selectedData.OpenCollAmount) {
                                                        amount = (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal()).Digits2();
                                                    }
                                                }
                                                self.ReimbursementRequestLineGridView4.addRow({
                                                    DocEntry: self.ReimbursementRequest.DocEntry(),
                                                    LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestPrepaymentLines().concat(DeleteDataList4)),
                                                    VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestPrepaymentLines().concat(DeleteDataList4)),
                                                    BaseType: selectedData.ObjectType,
                                                    BaseEntry: selectedData.DocEntry,
                                                    BaseNum: selectedData.DocNum,
                                                    TotalAmount: selectedData.Amount,
                                                    OpenAmount: selectedData.OpenCollAmount,
                                                    Amount: amount,
                                                    PrepaymentDate: selectedData.CreateDate,
                                                    PrepaymentReason: selectedData.OtherTip,
                                                    BaseVoucherNo: selectedData.VoucherNo,
                                                    UIStatus: "New"
                                                }, false, {
                                                    AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                        if (line.OpenAmount() < newValue) {
                                                            app.message("本次冲预付款金额不能大于未清的金额");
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
                            }
                        }
                        app.message("温馨提示：记账公司和收款公司都与预付款单上信息相同时，才能调出需冲销的预付款单！", "YesNo", handlingMethod);
                        
                    };

                    //删除行
                    self.deleteLineEvent4 = function () {
                        try {
                            var line = self.ReimbursementRequestLineGridView4.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList4.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView4.deleteRow();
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
                            var InvCompanyId = self.ReimbursementRequest.InvCompanyId();
                            var conds = [
                                //{ FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" }
                            ];
                            var args = {
                                url: "api/Collection/GetOpenCollectList",
                                isSingle: false,
                                title: "未清的收款单",
                                searchField: "名称",
                                primaryKey: "DocNum",
                                init: {
                                    fields: [
                                        { name: "DocNum", description: "收款单号", width: 100 },
                                        { name: "CreateDate", description: "收款日期", width: 80 },
                                        { name: "Amount", description: "收款金额", width: 100 },
                                        { name: "OpenReiAmount", description: "未清金额", width: 100 },
                                        { name: "Creator", description: "创建人", width: 60 },
                                        { name: "Remarks", description: "收款备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.DocNum = ko.observable(entity.DocNum);
                                    myself.CreateDate = ko.observable(entity.CreateDate);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenReiAmount = ko.observable(entity.OpenReiAmount);
                                    myself.Creator = ko.observable(entity.Creator);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds,
                                    Sorts: [
                                        { FieldName: "DocEntry", type: "Descending" }
                                    ]
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        var amount = 0;
                                        if (self.ReimbursementRequest.Amount() <= selectedData.OpenReiAmount && self.ReimbursementRequest.ReimbursementRequestCollectionLines().length === 0) {
                                            amount = self.ReimbursementRequest.Amount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() > selectedData.OpenReiAmount) {
                                                amount = selectedData.OpenReiAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() <= selectedData.OpenReiAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementRequestLineGridView5.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestCollectionLines().concat(DeleteDataList5)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestCollectionLines().concat(DeleteDataList5)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            BaseNum: selectedData.DocNum,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenReiAmount,
                                            Amount: amount,
                                            CollectionDate: selectedData.CreateDate,
                                            CollectionReason: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenReiAmount() < newValue) {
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
                            var line = self.ReimbursementRequestLineGridView5.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList5.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView5.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }
                //gridview(冲销明细)添加行删除行处理---预收款
                {
                    //被删除行的集合
                    var DeleteDataList8 = [];

                    //添加行
                    self.newLineEvent8 = function () {
                        try {
                            var InvCompanyId = self.ReimbursementRequest.InvCompanyId();
                            var conds = [
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/AdvanceReceive/GetOpenReceiveList",
                                isSingle: false,
                                title: "未清的预付款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "BaseEntry", description: "预收款申请单编号", width: 120 },
                                        { name: "DocNum", description: "预收款单号(财务)", width: 120 },
                                        { name: "CreateDate", description: "收款日期", width: 80 },
                                        { name: "Amount", description: "预收款金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "收款用途", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.DocNum = ko.observable(entity.DocNum);
                                    myself.BaseEntry = ko.observable(entity.BaseEntry);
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
                                        console.log(selectedData);
                                        var amount = self.ReimbursementRequest.Amount();
                                        self.ReimbursementRequestLineGridView8.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines().concat(DeleteDataList8)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAdvanceReceiveLines().concat(DeleteDataList8)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: amount,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次冲预收款金额不能大于未清的金额");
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
                    self.deleteLineEvent8 = function () {
                        try {
                            var line = self.ReimbursementRequestLineGridView8.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList8.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView8.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(冲应付明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList7 = [];

                    //添加行
                    self.newLineEvent7 = function () {
                        try {

                            var conds = [];
                            var args = {
                                url: "api/AccountsPayable/GetOpenAccountsPayableList",
                                isSingle: false,
                                title: "未清的应付款单",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocNum", description: "应付单号", width: 100 },
                                        { name: "Amount", description: "应付款金额", width: 100 },
                                        { name: "OpenAmount", description: "未还金额", width: 100 },
                                        { name: "CostTypeName", description: "费用类型", width: 100 },
                                        { name: "InvCompanyName", description: "所属公司", width: 100 },
                                        { name: "InvOrganizationName", description: "所属部门", width: 100 },
                                        { name: "Remarks", description: "应付款备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.DocNum = ko.observable(entity.DocNum);
                                    myself.Amount = ko.observable(entity.Amount);
                                    myself.OpenAmount = ko.observable(entity.OpenAmount);
                                    myself.CostTypeName = ko.observable(entity.CostTypeName);
                                    myself.InvCompanyName = ko.observable(entity.InvCompanyName);
                                    myself.InvOrganizationName = ko.observable(entity.InvOrganizationName);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {

                                        self.ReimbursementRequestLineGridView7.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines().concat(DeleteDataList7)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines().concat(DeleteDataList7)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            BaseNum: selectedData.DocNum,
                                            CostTypeName: selectedData.CostTypeName,
                                            InvCompanyName: selectedData.InvCompanyName,
                                            InvOrganizationName: selectedData.InvOrganizationName,
                                            AccRemarks: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false, {
                                            AmountChanged: function (line, newValue, arg2, arg3, arg4) {
                                                if (line.OpenAmount() < newValue) {
                                                    app.message("本次冲销款金额不能大于未清的金额");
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
                    self.deleteLineEvent7 = function () {
                        try {
                            var line = self.ReimbursementRequestLineGridView7.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList7.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView7.deleteRow();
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
                            self.ReimbursementRequestLineGridView3.addRow({
                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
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

                            for (var i in self.selectedList()) {
                                var reimbursement = self.selectedList()[i];
                                //新添加的行可以直接删除，不需要传到后台
                                if (reimbursement.UIStatus() !== "New") {
                                    reimbursement.UIStatus("Delete");
                                    //DeleteDataList3.push(reimbursement);
                                    self.ReimbursementRequest.UIStatus("Modify");
                                }
                                self.ReimbursementRequest.ReimbursementRequestDividingLines.remove(reimbursement);
                            }

                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            self.IOOrderDisable(true);
                            if (value !== "Person") {//不是私人费用，清空私人费用姓名
                                self.ReimbursementRequest.EmployeePersonId("");
                                self.ReimbursementRequest.EmployeePersonName("");
                            }

                            if (value !== "Share") {
                                self.ReimbursementRequest.ReimbursementRequestDividingLines().forEach(function (reimbursementRequestDividing) {
                                    //var reimbursementRequestDividing = self.ReimbursementRequest.ReimbursementRequestDividingLines()[a];
                                    if (reimbursementRequestDividing.UIStatus() !== "New") {
                                        reimbursementRequestDividing.UIStatus("Delete");
                                        //DeleteDataList3.push(reimbursementRequestDividing);
                                        self.ReimbursementRequest.UIStatus("Modify");
                                        self.ReimbursementRequest.ReimbursementRequestDividingLines.remove(reimbursementRequestDividing);
                                    } else {
                                        console.log("reimbursementRequestDividing.UIStatus() === 'New'");
                                        console.log(self.ReimbursementRequest.ReimbursementRequestDividingLines());
                                    }
                                });
                                self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
                            } else if (value !== "Other") {
                                self.IOOrderDisable(false);//其他类型不显示所属部门，不考虑其状态
                            }
                            else {
                                console.log("不需要清空分摊明细");

                            }
                        } catch (e) {
                            app.message(e);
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
                                                        var avgAmount = (self.ReimbursementRequest.ReimbursementAmount() / res.RecordCount).Digits2();
                                                        var sumAvgAmount = 0.0;
                                                        //自动添加行
                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                            if (res.RecordCount === (index + 1)) {
                                                                avgAmount = (self.ReimbursementRequest.ReimbursementAmount() - sumAvgAmount).Digits2();
                                                            }
                                                            self.ReimbursementRequestLineGridView3.addRow({
                                                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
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


                    //分摊类型为全员分摊
                    self.changeShareType = function () {
                        if (!flagData()) {
                            return;
                        }
                        //分摊类型去掉了，不需要这个限制关联了
                        ////这个方法是 分摊类型值发生改变的时候 调用的，首先 如果 分摊类型 改变为 全员分摊，获取所有人员进行分摊
                        //if (self.ReimbursementRequest.ShareType() === "All") {
                        //    self.ReimbursementRequest.InvOrganizationCode("seajet");
                        //    self.ReimbursementRequest.InvOrganizationName("总公司");
                        //    //self.AddApportionment('seajet');

                        //    self.IOOrderDisable(false);

                        //} else{
                        //    self.ReimbursementRequest.InvOrganizationCode(null);
                        //    self.ReimbursementRequest.InvOrganizationName(null);
                        //    self.IOOrderDisable(true);
                        //    //如果 分摊类型 改变为 指定分摊，不管是从空变为指定，还是全员变为指定，清空分摊行表都是没有问题的，所以打开注释    --李枫
                        //    self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
                        //}
                    }

                    //全选
                    {
                        self.AllSelectedCheckbox = ko.observable("No");
                        self.selectedList = ko.observableArray();
                        self.enableDelete = ko.observable(false);
                        ko.computed(function () {
                            if (self.selectedList().length > 0) {
                                self.enableDelete(true);
                            } else {
                                self.enableDelete(false);
                            }
                        });
                        //全选操作
                        self.allSelectedEvent = function (obj, element, context) {
                            try {
                                if (self.AllSelectedCheckbox() === "Yes") {
                                    for (var i in self.ReimbursementRequest.ReimbursementRequestDividingLines()) {
                                        var line = self.ReimbursementRequest.ReimbursementRequestDividingLines()[i];
                                        if (line.Choosed() !== "Yes") {
                                            line.Choosed("Yes");
                                            self.selectedList.push(line);
                                        }
                                    }
                                } else {
                                    for (var i in self.selectedList()) {
                                        var line = self.selectedList()[i];
                                        line.Choosed("No");
                                    }
                                    self.selectedList([]);
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        }

                        //行选择操作
                        self.selectedEvent = function (line, element, context) {
                            try {
                                if (line.Choosed() === "Yes") {
                                    self.selectedList.push(line);
                                } else {
                                    for (var i in self.selectedList()) {
                                        var arg = self.selectedList()[i];
                                        if (arg === line) {
                                            self.selectedList.remove(arg);
                                        }
                                    };
                                }
                            } catch (e) {
                                app.message(e);
                            }
                        }

                    }

                }

                //gridview(文件管理)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList6 = [];

                    //添加行
                    self.newLineEvent6 = function (obj, files) {
                        try {
                            self.ReimbursementRequestLineGridView6.addRow({
                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                CompanyId: "seajet",
                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAttLines().concat(DeleteDataList6)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestAttLines().concat(DeleteDataList6)),
                                UploadDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                UploadUserId: app.user.userId(),
                                UploadUser: app.user.userName(),
                                Imgs: "",
                                ImgName: "",
                                UIStatus: "New",
                                ObjectType: "ReimbursementRequest"
                            });
                            if (self.ReimbursementRequest.UIStatus() === "Original")
                                self.ReimbursementRequest.UIStatus("Modify");
                            self.isSave(true);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    self.saveAttachmentLine = function () { }

                    //删除行
                    self.deleteLineEvent6 = function () {
                        try {
                            var line = self.ReimbursementRequestLineGridView6.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList6.push(line);
                                self.ReimbursementRequest.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementRequestLineGridView6.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.ReimbursementRequest.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/ReimbursementRequest/GetRecords", self.ReimbursementRequest.DocEntry());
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
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.Count(self.EditText());
                        });
                    };
                    self.EditAmount3 = function () {
                        if (Common.Validate.isDouble(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.Amount(self.EditText());
                        });
                    };
                    self.EditDate3 = function () {
                        if (Common.Validate.IsDate(self.EditText())) {
                            app.message("输入内容的格式不正确"); return false;
                        }
                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (item, index) {
                            item.DocDate(self.EditText());
                        });
                    };

                    //分摊明细选择组织机构
                    {
                        var eachOrganization = function (obj, array) {
                            if (array === undefined) {
                                array = [];
                                //除了离职员工外 修改条件时，要把下面拼括号的index也改了
                                array.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                array.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" });
                                array.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" });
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

                                                self.AddApportionment(line.code());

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

                        //分摊明细选择人员分摊
                        self.selectUserShareEvent = function () {
                            try {

                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                                    { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" }
                                ];
                                var args = {
                                    url: "api/Employee/GetRecords",
                                    isSingle: false,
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
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedDatas) {
                                        var a = 0;
                                        ko.utils.arrayForEach(self.ReimbursementRequest.ReimbursementRequestDividingLines(), function (inner, j) {
                                            if (inner.UIStatus() !== "Detele") {
                                                a = a + 1;
                                            }
                                        })
                                        var avgAmount = (self.ReimbursementRequest.ReimbursementAmount() / (selectedDatas.length + a)).Digits2();
                                        for (var n in self.ReimbursementRequest.ReimbursementRequestDividingLines()) {
                                            if (self.ReimbursementRequest.ReimbursementRequestDividingLines()[n].UIStatus() !== "Detele") {
                                                self.ReimbursementRequest.ReimbursementRequestDividingLines()[n].Amount(avgAmount);
                                            }
                                        }
                                        //var sumAvgAmount = 0.0;
                                        //自动添加行
                                        ko.utils.arrayForEach(selectedDatas, function (item, index) {
                                            if (selectedDatas.length === (index + 1)) {
                                                avgAmount = (self.ReimbursementRequest.ReimbursementAmount() - avgAmount * (selectedDatas.length - 1)).Digits2();
                                            }
                                            self.ReimbursementRequestLineGridView3.addRow({
                                                DocEntry: self.ReimbursementRequest.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                                InvOrganizationCode: item.OrganizationCode,
                                                InvOrganizationName: item.OrganizationName,
                                                EmployeeId: item.EmployeeId,
                                                EmployeeName: item.EmployeeName,
                                                Count: 1,
                                                Amount: avgAmount,
                                                DocDate: (new Date()).format("yyyy-MM-dd"),
                                                UIStatus: "New"
                                            });
                                            //sumAvgAmount += avgAmount;
                                        });
                                    },
                                    noSelectedValueCallBack: function () {

                                    }
                                };
                                Common.ChooseFormList.show(app, args);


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

                                        var newLine = self.ReimbursementRequestLineGridView3.addRow({
                                            DocEntry: self.ReimbursementRequest.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.ReimbursementRequest.ReimbursementRequestDividingLines().concat(DeleteDataList3)),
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
                                            conditions.push({ FieldName: "OrganizationName", Operation: "EQUAL", ConditionValue: InvOrganizationName, Relationship: "AND" });
                                        }
                                        if (Common.Utilities.isEmpty(EmployeeName) === false) {
                                            conditions.push({ FieldName: "EmployeeName", Operation: "EQUAL", ConditionValue: EmployeeName, Relationship: "AND" });
                                            conditions.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" });
                                            conditions.push({ FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "W", Relationship: "AND" });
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

                //复制
                self.copyEvent = function () {
                    try {
                        self.ReimbursementRequest.UIStatus("New");
                        self.ReimbursementRequest.DocEntry(Common.Utilities.GetMaxDocEntry("ReimbursementRequest"));
                        self.ReimbursementRequest.CreatorId(app.user.userId());
                        self.ReimbursementRequest.Creator(app.user.userName());
                        self.ReimbursementRequest.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.ReimbursementRequest.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        //如果不清除这三个字段，复制出来的单据会获取到被复制的单据的修改时间，修改人；申请单的凭单备注不可编辑，所以值不需要带过来
                        self.ReimbursementRequest.Updator("");
                        self.ReimbursementRequest.UpdatorId("");
                        self.ReimbursementRequest.UpdateDate("");
                        self.ReimbursementRequest.Remarks("");
                        self.ReimbursementRequest.IsWaitInvoice("N");

                        self.ReimbursementRequest.CompanyId(app.user.company());
                        self.ReimbursementRequest.CompanyName(app.user.companyname());
                        self.ReimbursementRequest.OrganizationCode(app.user.organization());
                        self.ReimbursementRequest.OrganizationName(app.user.organizationname());

                        self.ReimbursementRequest.Canceled("No");
                        self.ReimbursementRequest.DocStatus("Open");
                        self.ReimbursementRequest.FinalState("Waitting");
                        self.ReimbursementRequest.Closed("No");
                        self.ReimbursementRequest.Approve(null);
                        self.ReimbursementRequest.ApproveStatus(null);
                        self.ReimbursementRequest.ApprovalCount(null);
                        self.ReimbursementRequest.ApproveNoteEntry(null);
                        self.ReimbursementRequest.IsRepaymentAccountsPayable("No");
                        self.ReimbursementRequest.IsRepaymentPrepay("No");
                        self.ReimbursementRequest.IsRepaymentBorrow("No");

                        for (var i = 0; i < self.ReimbursementRequest.ReimbursementRequestLines().length; i++) {
                            var line = self.ReimbursementRequest.ReimbursementRequestLines()[i];
                            line.UIStatus("New");
                        }
                        //for (var i = 0; i < self.ReimbursementRequest.ReimbursementRequestRepaymentLines().length; i++) {
                        //    var line = self.ReimbursementRequest.ReimbursementRequestRepaymentLines()[i];
                        //    line.UIStatus("New");
                        //}
                        //分摊
                        if (self.ReimbursementRequest.ReimbursementType() === 'Share' && self.isDividing()) {
                            for (var i = 0; i < self.ReimbursementRequest.ReimbursementRequestDividingLines().length; i++) {
                                var line = self.ReimbursementRequest.ReimbursementRequestDividingLines()[i];
                                line.UIStatus("New");
                            }
                        } else {
                            self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
                        }
                        self.ReimbursementRequest.ReimbursementRequestAccountsPayableLines([]);
                        self.ReimbursementRequest.ReimbursementRequestPrepaymentLines([]);
                        self.ReimbursementRequest.ReimbursementRequestRepaymentLines([]);
                        self.ReimbursementRequest.ReimbursementRequestAttLines([]);
                    } catch (e) {
                        app.message(e);
                    }
                }


                //保存发票信息
                self.InvoiceUploaderEvent = function () {
                    try {
                        var flag = true;
                        $.each(self.ReimbursementRequest.ReimbursementRequestLines(), function (index, data) {
                            if (Common.Utilities.isEmpty(data.VatName()) === false && data.VatCode() !== '22') {
                                if (Common.Utilities.isEmpty(data.AmountBeforeVat()) || Common.Utilities.isEmpty(data.InvoiceCode()) || Common.Utilities.isEmpty(data.InvoiceNo())) {
                                    flag = false;
                                    return false;
                                }
                            }
                        });
                        if (flag) {
                            self.ReimbursementRequest.IsWaitInvoice('No');

                            Common.Utilities.ajax("api/ReimbursementRequest/SaveInvoice", ko.toJSON(self.ReimbursementRequest),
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
                                    self.ReimbursementRequest.IsWaitInvoice('Yes');
                                    app.message(e);
                                }
                            );

                        }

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
                            Models: self.Collectionist,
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
                                    Conditions: conds,
                                    Sorts: [
                                        { FieldName: "VisOrder", type: "Ascending" }
                                    ]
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

                    //原来的changeDepartmentEvent
                    //self.changeDepartmentEvent = function (obj, value) {
                    //    if (Common.Utilities.isEmpty(value)) {
                    //        obj.InvOrganizationCode(null);
                    //        obj.InvOrganizationName(null);
                    //        return;
                    //    }
                    //}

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
                            ////先清空一下  去掉费用类型和  报销类型的关联
                            //obj.ReimbursementType(null);
                            //obj.ShareType(null);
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
                                    myself.ShareType = ko.observable(entity.ShareType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CostTypeCode(selectedData.Code);
                                    obj.CostTypeName(selectedData.Name);
                                    obj.CostTypeType(selectedData.Type);
                                    //if (selectedData.Type === 'Share' || selectedData.Type === 'Other') {
                                    //    obj.ReimbursementType(selectedData.Type);
                                    //}
                                    //if (!Common.Utilities.isEmpty(selectedData.ShareType)) {
                                    //    obj.ShareType(selectedData.ShareType);
                                    //    if (selectedData.Type !== 'Share') {
                                    //        obj.ShareType(null);
                                    //    }
                                    //    if (selectedData.ShareType === "All") {
                                    //        obj.InvOrganizationCode("seajet");
                                    //        obj.InvOrganizationName("总公司");
                                    //        //self.AddApportionment('seajet');
                                    //        self.IOOrderDisable(false);
                                    //    }
                                    //}
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);
                                        //obj.ReimbursementType(null);
                                        //obj.ShareType(null);
                                        //obj.InvOrganizationCode(null);
                                        //obj.InvOrganizationName(null);
                                        //self.IOOrderDisable(true);
                                        //self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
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
                            ////重新选择时清空一下之前的值
                            //obj.ReimbursementType(null);
                            //obj.ShareType(null);
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                //obj.ReimbursementType(null);
                                //obj.ShareType(null);
                                //self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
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
                                    //if (response.data[0].Type === 'Share' || response.data[0].Type === 'Other') {
                                    //    obj.ReimbursementType(response.data[0].Type);
                                    //}
                                    //if (!Common.Utilities.isEmpty(response.data[0].ShareType)) {
                                    //    obj.ShareType(response.data[0].ShareType);
                                    //    if (response.data[0].ShareType === "All") {
                                    //        obj.InvOrganizationCode("seajet");
                                    //        obj.InvOrganizationName("总公司");
                                    //        //self.AddApportionment('seajet');
                                    //        self.IOOrderDisable(false);
                                    //    }
                                    //}
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                //obj.ReimbursementType(null);
                                //obj.ShareType(null);
                                //obj.InvOrganizationCode(null);
                                //obj.InvOrganizationName(null);
                                //self.ReimbursementRequest.ReimbursementRequestDividingLines([]);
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
                                { FieldName: "isSupplier", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/BusinessPartner/GetRecords",
                                isSingle: true,
                                title: "收款公司",
                                searchField: "公司名称",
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
                                    myself.BPType = ko.observable(entity.BPType);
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
                                { FieldName: "isSupplier", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                searchField: "开户名",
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

                /////////////私人费用人员选择/////////////////////////////////////////////////////////
                {
                    //私人费用人员选择
                    self.selectEmployeePersonNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },

                            ];
                            if (self.ReimbursementRequest.ReimbursementType() === 'Person') {
                                conds.push({ FieldName: "IsPrivate", Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "私人费用",
                                searchField: "姓名",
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
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.EmployeePersonId(selectedData.EmployeeId);
                                    obj.EmployeePersonName(selectedData.EmployeeName);
                                    obj.InvOrganizationCode(selectedData.OrganizationCode);
                                    obj.InvOrganizationName(selectedData.OrganizationName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.EmployeePersonId(null);
                                        obj.EmployeePersonName(null);
                                        obj.InvOrganizationCode(null);
                                        obj.InvOrganizationName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.EmployeePersonId(response.data[0].EmployeeId);
                                    obj.EmployeePersonName(response.data[0].EmployeeName);
                                    obj.InvOrganizationCode(response.data[0].OrganizationCode);
                                    obj.InvOrganizationName(response.data[0].OrganizationName);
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
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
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
                                        if (self.ReimbursementRequest.ReimbursementRequestLines().length > 1) {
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
                                        if (self.ReimbursementRequest.ReimbursementRequestLines().length > 1) {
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
                            if (self.ReimbursementRequest.ReimbursementRequestLines().length > 1) {
                                for (var m in self.ReimbursementRequest.ReimbursementRequestLines()) {
                                    self.ReimbursementRequest.ReimbursementRequestLines()[m].ReimbursementTypeCode(line.ReimbursementTypeCode());
                                    self.ReimbursementRequest.ReimbursementRequestLines()[m].ReimbursementTypeName(line.ReimbursementTypeName());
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
                                            { name: "Name", description: "名称", width: 150 },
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
                                            line.AmountVat(null);
                                            line.AmountBeforeVat(null);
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
                                    line.AmountVat(null);
                                    line.AmountBeforeVat(null);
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
                                        if (!Common.Utilities.isEmpty(line.Amount())) {
                                            line.AmountVat(Common.Convert.ToDouble(line.Amount() * line.VatRate()).Digits2());
                                            line.AmountBeforeVat(Common.Convert.ToDouble(line.Amount() * (1 - line.VatRate())).Digits2());
                                        }
                                    } else {
                                        self.selectedVatEvent(line, conditions);
                                    }
                                } else {
                                    line.VatCode(null);
                                    line.VatName(null);
                                    line.VatRate(null);
                                    line.AmountVat(null);
                                    line.AmountBeforeVat(null);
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
                                            //{ name: "CompanyId", description: "公司编码", width: 100 },
                                            //{ name: "CompanyName", description: "公司名称", width: 100 }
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

        };
        return ReimbursementRequestViewModel;
    });
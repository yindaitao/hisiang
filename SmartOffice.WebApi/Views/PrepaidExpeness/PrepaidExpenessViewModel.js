
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementModel: "Views/Models/ReimbursementModel",
        JournalEntryViewModel: "Views/JournalEntry/JournalEntryViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    }
});
define(['Enumerator', 'ReimbursementModel', 'JournalEntryViewModel', 'FI_JournalEntry_ViewViewModel'],
    function (Enumerator, ReimbursementModel, JournalEntryViewModel, FI_JournalEntry_ViewViewModel) {
        var PrepaidExpenessViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "PrepaidExpenessInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //单据来源
            self.baseFrom = ko.observable(options.baseFrom);

            //业务Model
            var myModel = new ReimbursementModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //所属部门
            self.IOOrderDisable = ko.observable(true);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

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
            //列表4【冲收款子表】
            self.ReimbursementLineGridView5 = new MagicBox.GridView();
            //列表【文件管理】
            self.ReimbursementLineGridView6 = new MagicBox.GridView();

            //借款余额
            self.borrowBalance = ko.observable(0);
            //预付款余额
            self.prepayBalance = ko.observable(0);
            //收款余额
            self.collectBalance = ko.observable(0);

            self.isWaitInvoiceUploadFlag = ko.observable(false);

            self.emReimbursementType = ko.observableArray([{ Code: "PrepaidExpeness", Value: "E", Name: "预提费用", },]);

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
                writeOffCollectionTotal: ko.observable(0)
            }

            var flagData = ko.observable(false);
            //var borrowBalanceflagData = ko.observable(false);
            //var prepayBalanceflagData = ko.observable(false);
            //var collectBalanceflagData = ko.observable(false);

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

                    }

                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
                                    //OpenBorrow(self.Reimbursement.CreatorId());
                                    //borrowBalanceflagData(true);
                                    //prepayBalanceflagData(true);
                                    flagData(true);
                                }
                                break;
                            case "CreateNewRequest"://系统数据直接创建新订单
                                {
                                    CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
                                    self.Reimbursement.Remarks(options.baseObject.RemarksText);
                                    self.Reimbursement.OperatingRemarks(options.baseObject.detailRemark);
                                    if (options.baseObject.FromType === "Common") {
                                        self.Reimbursement.ReimbursementType("Share");
                                        self.Reimbursement.ShareType("Part");

                                    }
                                    if (options.baseObject.FromType === "Private") {
                                        self.Reimbursement.ReimbursementType("Person");
                                        self.Reimbursement.EmployeePersonId(options.baseObject.BelongUsers.EmployeeId);
                                        self.Reimbursement.EmployeePersonName(options.baseObject.BelongUsers.EmployeeName);
                                        //self.Reimbursement.OperatingRemarks(options.baseObject.RemarksText);
                                    }
                                    self.Reimbursement.CostTypeCode(options.baseObject.Data[0].CostTypeCode);
                                    self.Reimbursement.CostTypeName(options.baseObject.Data[0].CostTypeName);
                                    self.Reimbursement.CostTypeType(options.baseObject.Type);
                                    self.Reimbursement.InvDate(options.baseObject.RqDate);
                                    self.Reimbursement.InvCompanyId(options.baseObject.InvComCode);
                                    self.Reimbursement.InvCompanyName(options.baseObject.InvComName);
                                    self.Reimbursement.PayType("ToBank");
                                    self.ReimbursementLineGridView.addRow({
                                        DocEntry: self.Reimbursement.DocEntry(),
                                        LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                        Currency: "CNY",
                                        Count: 1,
                                        VatCode: 22,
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
                                            self.ReimbursementLineGridView3.addRow({
                                                DocEntry: self.Reimbursement.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementDividingLines().concat(DeleteDataList3)),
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
                                            if (Common.Utilities.isEmpty(self.Reimbursement.OperatingRemarks())) {
                                                strRemark = "   " + strRemark;
                                            } else {
                                                strRemark = self.Reimbursement.OperatingRemarks() + "   " + strRemark;
                                            }
                                            self.Reimbursement.OperatingRemarks(strRemark);
                                        }
                                    });

                                    app.loading(false);
                                    //return false;

                                    self.Reimbursement.ReimbursementLines()[0].Amount(RqTotalAmount.toFixed(2));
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
                                            self.Reimbursement.InvOrganizationCode(DefaultOrgInfo.data[0].SRDefaultOrgCode);
                                            self.Reimbursement.InvOrganizationName(DefaultOrgInfo.data[0].OrganizationName);
                                        }
                                    }
                                    if (options.baseObject.FromType === "Private") {
                                        self.Reimbursement.InvOrganizationCode(options.baseObject.BelongUsers.OrganizationCode);
                                        self.Reimbursement.InvOrganizationName(options.baseObject.BelongUsers.Name);
                                    }
                                    //borrowBalanceflagData(true);
                                    //prepayBalanceflagData(true);
                                    //collectBalanceflagData(true);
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
                        console.log("ko.computed")
                        var State = self.ReimbursementLineGridView.loading();
                        var State2 = self.ReimbursementLineGridView2.loading();
                        var State3 = self.ReimbursementLineGridView3.loading();
                        var State4 = self.ReimbursementLineGridView4.loading();
                        var State5 = self.ReimbursementLineGridView5.loading();
                        var State6 = self.ReimbursementLineGridView6.loading();
                        if (flagData() === true && State === false && State2 === false
                            && State3 === false && State4 === false && State5 === false && State6 === false) {
                            if ((self.Reimbursement.Canceled() === "Yes"//单据已取消
                                || self.Reimbursement.DocStatus() === "Close"//单据已关闭
                                //|| self.Reimbursement.FinalState() === 'Finish'//单据完结
                                || (self.Reimbursement.DocStatus() === "Open"
                                    //&& self.Reimbursement.Approve() === "Yes"
                                    //&& self.Reimbursement.ApproveStatus() !== 'Rejected'
                                )
                                || (self.Reimbursement.UIStatus() !== "New"
                                    && self.Reimbursement.UIStatus() === "Orignal")//进入审核并且示被拒绝
                            ) //&& self.baseFrom() !== "approveNote"
                            ) {
                                self.OrderDisable(true);
                            }
                            //只要单据完结，都不可以修改
                            else if (self.Reimbursement.FinalState() === 'Finish') {
                                self.OrderDisable(true);
                            }
                            else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager"
                                || (self.Reimbursement.CreatorId() !== undefined && self.Reimbursement.CreatorId().toString() === app.user.userId())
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
                    });

                    /*=================================================================================*/
                    //TODO
                    //监控子表集合，判断是否有删除行的行为
                    {
                        //总计金额
                        ko.computed(function () {
                            //OpenPrepay(self.Reimbursement.InvCompanyId(), self.Reimbursement.BPCode());
                            //OpenCollect(self.Reimbursement.InvCompanyId());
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

                            //费用明细
                            for (var i in self.Reimbursement.ReimbursementLines()) {
                                var line = self.Reimbursement.ReimbursementLines()[i];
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
                            for (var i in self.Reimbursement.ReimbursementDividingLines()) {
                                var line = self.Reimbursement.ReimbursementDividingLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.qtyTotal((self.sum.qtyTotal() + Common.Convert.ToDouble(line.Count())).Digits2());
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }


                            //冲销明细
                            for (var i in self.Reimbursement.ReimbursementRepaymentLines()) {
                                var line = self.Reimbursement.ReimbursementRepaymentLines()[i];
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

                            //记录状态
                            var uiStatus = self.Reimbursement.UIStatus();
                            var status = self.Reimbursement.Status();

                            self.Reimbursement.ReimbursementAmount(self.sum.costAmountTotal().Digits2());
                            self.Reimbursement.WriteOffAmount((self.sum.writeOffAmountTotal() + self.sum.writeOffPrepaymentTotal()).Digits2());
                            self.Reimbursement.Amount((self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() - self.sum.writeOffPrepaymentTotal()).Digits2());

                            //回写状态
                            self.Reimbursement.UIStatus(uiStatus);
                            self.Reimbursement.Status(status);

                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO

                    //监听
                    {
                        self.Reimbursement.ShareType.subscribe(function (newValue) {
                            if (flagData()) {
                                self.changeShareType();
                            }
                        }, self.Reimbursement.ShareType);
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };

            //var OpenBorrow = function (val) {
            //    var Creator = val.toString();
            //    //获取借款余额
            //    Common.Utilities.ajax("api/Borrow/GetBorrowBalance", Creator, function (response) {
            //        self.borrowBalance(response.data);
            //        borrowBalanceflagData(true);
            //    }, function (error) {
            //        app.message(error);
            //    });
            //}

            //var OpenPrepay = function (val1, val2) {
            //    if (!Common.Utilities.isEmpty(val1) && !Common.Utilities.isEmpty(val2)) {
            //        //获取预付款余额
            //        Common.Utilities.ajax("api/PePrePayment/GetPrepayBalance", JSON.stringify({ "InvCompanyId": val1, "BPCode": val2 }), function (response) {
            //            self.prepayBalance(response.data);
            //            prepayBalanceflagData(true);
            //        }, function (error) {
            //            app.message(error);
            //        });
            //    } else {
            //        prepayBalanceflagData(true);
            //        return;
            //    }

            //}
            //var OpenCollect = function (val1) {
            //    if (!Common.Utilities.isEmpty(val1)) {
            //        //获取收款余额
            //        Common.Utilities.ajax("api/Collection/GetCollectBalance", JSON.stringify({ "InvCompanyId": val1 }), function (response) {
            //            self.collectBalance(response.data);
            //            collectBalanceflagData(true);
            //        }, function (error) {
            //            app.message(error);
            //        });
            //    } else {
            //        collectBalanceflagData(true);
            //        return;
            //    }

            //}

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
                Common.Utilities.ajax("api/Reimbursement/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        //OpenBorrow(response.data[0].CreatorId);
                        //OpenPrepay(response.data[0].InvCompanyId, response.data[0].BPCode);
                        //OpenCollect(response.data[0].InvCompanyId);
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
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.PrepaidExpenessClose(args);
                        }
                    });
                }
                else {
                    app.PrepaidExpenessClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Reimbursement"));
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

                bindUIModel.ReimbursementType("PrepaidExpeness");
                bindUIModel.PayType("NoPayment");

                bindUIModel.BaseType("-1");
                bindUIModel.BaseEntry("-1");
            };

            //事件处理
            {

                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reimbursement.Canceled("Yes");
                                self.Reimbursement.UIStatus("Modify");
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
                            //if (self.Reimbursement.ReimbursementType() === "Other") {
                            //    if (self.Reimbursement.InvOrganizationCode() === "seajet") {
                            //        app.message("部门费用时所属部门不允许是总公司");
                            //        return false;
                            //    } else {
                            //        var criteria = {
                            //            type: "Search",
                            //            Parameter: {
                            //                LoadChildren: "NoLoad",
                            //                Conditions: [
                            //                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            //                    { FieldName: "Code", Operation: "EQUAL", ConditionValue: self.Reimbursement.InvOrganizationCode() }
                            //                ],
                            //            },
                            //        };
                            //        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                            //        if (response.RecordCount >= 1) {
                            //            if (response.RecordCount === 1) {
                            //                if (response.data[0].ParentId === "-1") {
                            //                    app.message("部门费用时所属部门不允许是总公司");
                            //                    return false;
                            //                }
                            //            }
                            //        } else {
                            //            app.message("所属部门不存在，请检查");
                            //            return false;
                            //        }
                            //    }
                            //}

                            //if (self.Reimbursement.InvOrganizationCode() === "seajet") {
                            //    if (self.Reimbursement.ShareType() !== "All") {
                            //        app.message("所属部门不允许是总公司，请检查分摊类型");
                            //        return false;
                            //    }
                            //} else {
                            //    var criteria = {
                            //        type: "Search",
                            //        Parameter: {
                            //            LoadChildren: "NoLoad",
                            //            Conditions: [
                            //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            //                { FieldName: "Code", Operation: "EQUAL", ConditionValue: self.Reimbursement.InvOrganizationCode() }
                            //            ],
                            //        },
                            //    };
                            //    var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                            //    if (response.RecordCount >= 1) {
                            //        if (response.RecordCount === 1) {
                            //            if (response.data[0].ParentId==="-1") {
                            //                app.message("所属部门不能为顶级节点，请重新选择");
                            //                return false;
                            //            }
                            //        }
                            //    } else {
                            //        app.message("所属部门不存在，请检查");
                            //        return false;
                            //    }


                            //}




                            if (Common.Utilities.isEmpty(self.Reimbursement.ReimbursementType())) {
                                app.message("请选择报销类型");
                                return false;
                            }
                            if (self.Reimbursement.Amount() > 0) {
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
                            if (self.Reimbursement.ReimbursementType() === "Share") {
                                if (self.Reimbursement.ReimbursementDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (!Common.Utilities.isEmpty(self.Reimbursement.ShareType())) {
                                if (self.Reimbursement.ReimbursementDividingLines().length <= 0) {
                                    app.message("请添加分摊明细");
                                    return false;
                                }
                            }
                            if (self.Reimbursement.IsRepaymentBorrow() === "Yes") {
                                if (self.Reimbursement.ReimbursementRepaymentLines().length <= 0) {
                                    app.message("请添加冲销明细");
                                    return false;
                                }
                            }
                            if (self.Reimbursement.IsRepaymentPrepay() === "Yes") {
                                if (self.Reimbursement.ReimbursementPrepaymentLines().length <= 0) {
                                    app.message("请添加冲预付款明细");
                                    return false;
                                }
                            }
                            //if (self.Reimbursement.IsRepaymentCollect() === "Yes") {
                            //    if (self.Reimbursement.ReimbursementType() !== "Internal") {
                            //        app.message("报销类型是内部往来费用，才允许存在需支付单据");
                            //        return false;
                            //    }
                            //}
                            if (self.Reimbursement.IsRepaymentCollect() === "Yes") {
                                if (self.Reimbursement.ReimbursementCollectionLines().length <= 0) {
                                    app.message("请添加冲收款明细");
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
                                //if (Common.Utilities.isEmpty(self.Reimbursement.IsWaitInvoice()) || self.Reimbursement.IsWaitInvoice() === 'No') {
                                //    if (Common.Utilities.isEmpty(data.VatName())) {
                                //        app.message("费用明细,第" + (index + 1) + "行，请选择发票类型");
                                //        isNull = true;
                                //        return false;
                                //    }
                                //    //if (Common.Utilities.isEmpty(data.VatCode()) === false && data.VatCode() !== "22") {
                                //    //    if (Common.Utilities.isEmpty(data.InvoiceCode())) {
                                //    //        app.message("费用明细,第" + (index + 1) + "行，请填写发票代码");
                                //    //        isNull = true;
                                //    //        return false;
                                //    //    }
                                //    //    if (Common.Utilities.isEmpty(data.InvoiceNo())) {
                                //    //        app.message("费用明细,第" + (index + 1) + "行，请填写发票号");
                                //    //        isNull = true;
                                //    //        return false;
                                //    //    }
                                //    //}
                                //}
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
                        //验证明细内容-冲预付款
                        {
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementPrepaymentLines(), function (data, index) {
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
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementCollectionLines(), function (data, index) {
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
                        //正确的：需支付金额 > 收款总金额
                        if (self.Reimbursement.Amount().Digits2() < self.sum.writeOffCollectionTotal() && self.Reimbursement.IsRepaymentCollect() === "Yes") {
                            app.message("需支付金额不能小于冲收款总金额");
                            return false;
                        }
                        //验证明细表格是否有其他（费用名称）
                        {
                            var ReimbursementType = "";
                            ko.utils.arrayForEach(self.Reimbursement.ReimbursementLines(), function (item, index) {
                                if (index === 0) {
                                    ReimbursementType = item.ReimbursementTypeCode();
                                }
                                //if (ReimbursementType !== item.ReimbursementTypeCode()) {
                                //    app.message("费用明细不允许选择多种费用名称");
                                //    isNull = true;
                                //    return false;
                                //}
                            });
                            if (isNull) {
                                return false;
                            }
                        }
                        //验证是否勾选后补发票并进行提示
                        if (self.Reimbursement.IsWaitInvoice() === 'Yes') {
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

                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.Reimbursement.ReimbursementLines().push(line);
                    });
                    DeleteDataList2.forEach(function (line) {
                        self.Reimbursement.ReimbursementRepaymentLines().push(line);
                    });
                    DeleteDataList3.forEach(function (line) {
                        self.Reimbursement.ReimbursementDividingLines().push(line);
                    });
                    DeleteDataList4.forEach(function (line) {
                        self.Reimbursement.ReimbursementPrepaymentLines().push(line);
                    });
                    DeleteDataList5.forEach(function (line) {
                        self.Reimbursement.ReimbursementCollectionLines().push(line);
                    });
                    DeleteDataList6.forEach(function (line) {
                        self.Reimbursement.ReimbursementAttLines().push(line);
                    });

                    var saveUrl = "";
                    if (self.baseFrom() === "approveNote") {
                        saveUrl = "api/Reimbursement/ApproveingSave";
                    } else {
                        saveUrl = "api/Reimbursement/Save";
                    }
                    Common.Utilities.ajax(saveUrl, ko.toJSON(self.Reimbursement),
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
                                        options.Models.splice(0, 0, new myModel.Reimbursement(response.data));
                                    }
                                    if (options.callback) {
                                        options.callback(response.data.DocEntry);
                                    }
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                DeleteDataList = [];
                                DeleteDataList2 = [];
                                DeleteDataList3 = [];
                                DeleteDataList4 = [];
                                DeleteDataList5 = [];
                                DeleteDataList6 = [];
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
                        self.Reimbursement.Approve("Yes");
                        self.Reimbursement.ApproveStatus("Pending");
                        self.Reimbursement.ApprovalCount(Common.Convert.ToInt(self.Reimbursement.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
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

                            var conds = [
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                { BracketOpenNum: 1, FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "XCFY", Relationship: "OR" },
                                { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "SBFY", BracketCloseNum: 1, Relationship: "AND" },
                            ];
                            //if (conditions) {
                            //    conds = conditions;
                            //}
                            var args = {
                                url: "api/V_Reimbursement/GetRecords",
                                isSingle: false,
                                title: "薪资明细",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "DocEntry", description: "代码", width: 70 },
                                        { name: "DocNum", description: "名称", width: 140 },
                                        { name: "CostTypeName", description: "费用类型", width: 140 },
                                        { name: "ReimbursementTypeName", description: "名称", width: 140 },
                                        { name: "ReimbursementAmount", description: "金额", width: 100 },
                                        { name: "Remarks", description: "备注", width: 140 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
                                    myself.DocNum = ko.observable(entity.DocNum);
                                    myself.CostTypeName = ko.observable(entity.CostTypeName);
                                    myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                    myself.ReimbursementAmount = ko.observable(entity.ReimbursementAmount);
                                    myself.Remarks = ko.observable(entity.Remarks);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds,
                                    Sorts: [{ FieldName: "CreateDate", type: "Descending" }]
                                },
                                selectedCallBack: function (selectedDatas) {

                                    selectedDatas.forEach(function (selectedData) {
                                        console.log(selectedData)

                                        self.ReimbursementLineGridView.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                            Currency: "CNY",
                                            Count: 1,
                                            UIStatus: "New",
                                            ObjectType: "Reimbursement",
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            ReimbursementTypeCode: selectedData.DocNum,
                                            ReimbursementTypeName: selectedData.ReimbursementTypeName,
                                            Amount: selectedData.ReimbursementAmount,
                                            Remarks: selectedData.ReimbursementTypeName + " " + selectedData.Remarks,
                                        });

                                    });

                                },
                                noSelectedValueCallBack: function () {
                                    //if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //line.BaseType(null);
                                        //line.BaseEntry(null);
                                        //line.ReimbursementTypeCode(null);
                                        //line.ReimbursementTypeName(null);
                                        //line.Amount(null);
                                        //line.Remarks(null);
                                    //}
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.ReimbursementLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView.deleteRow();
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

                            var Creator = self.Reimbursement.CreatorId();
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
                                        if (self.Reimbursement.ReimbursementAmount() <= selectedData.OpenAmount && self.Reimbursement.ReimbursementLines().length === 0) {
                                            amount = self.Reimbursement.ReimbursementAmount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() > selectedData.OpenAmount) {
                                                amount = selectedData.OpenAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal() <= selectedData.OpenAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffAmountTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementLineGridView2.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementRepaymentLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementRepaymentLines().concat(DeleteDataList)),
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
                            var line = self.ReimbursementLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.Reimbursement.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ReimbursementLineGridView2.deleteRow();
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
                                        { name: "BaseEntry", description: "预付款申请单编号", width: 120 },
                                        { name: "DocNum", description: "预付款单号(财务)", width: 120 },
                                        { name: "CreateDate", description: "付款日期", width: 80 },
                                        { name: "Amount", description: "预付款金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "付款用途", width: 100 },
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
                                    myself.OpenAmount = ko.observable(entity.OpenCollAmount);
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
                                        if (self.Reimbursement.ReimbursementAmount() <= selectedData.OpenAmount && self.Reimbursement.ReimbursementPrepaymentLines().length === 0) {
                                            amount = self.Reimbursement.ReimbursementAmount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() > selectedData.OpenAmount) {
                                                amount = selectedData.OpenAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffPrepaymentTotal() <= selectedData.OpenAmount) {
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
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: amount,
                                            PrepaymentDate: selectedData.CreateDate,
                                            PrepaymentReason: selectedData.Remarks,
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
                                        if (self.Reimbursement.Amount() <= selectedData.OpenReiAmount && self.Reimbursement.ReimbursementCollectionLines().length === 0) {
                                            amount = self.Reimbursement.Amount();
                                        } else {
                                            if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() > selectedData.OpenReiAmount) {
                                                amount = selectedData.OpenReiAmount;
                                            } else if (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal() <= selectedData.OpenReiAmount) {
                                                amount = (self.sum.costAmountTotal() - self.sum.writeOffCollectionTotal()).Digits2();
                                            }
                                        }
                                        self.ReimbursementLineGridView5.addRow({
                                            DocEntry: self.Reimbursement.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementCollectionLines().concat(DeleteDataList5)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementCollectionLines().concat(DeleteDataList5)),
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
                                    DeleteDataList3.push(reimbursement);
                                    self.Reimbursement.UIStatus("Modify");
                                }
                                self.Reimbursement.ReimbursementDividingLines.remove(reimbursement);
                            }

                            //var line = self.ReimbursementLineGridView3.selectedRow;
                            //if (Common.Utilities.isEmpty(line)) {
                            //    app.message("未选中任何行");
                            //    return;
                            //}
                            ////新添加的行可以直接删除，不需要传到后台
                            //if (line.UIStatus() !== "New") {
                            //    line.UIStatus("Delete");
                            //    DeleteDataList3.push(line);
                            //    self.Reimbursement.UIStatus("Modify");
                            //}
                            //self.isSave(true);
                            //self.ReimbursementLineGridView3.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }


                    //下拉款值改变时，将分摊明细表清空
                    self.selectChange = function (value) {
                        try {
                            self.IOOrderDisable(true);

                            if (value !== "Share") {
                                self.Reimbursement.ShareType("");
                                DeleteDataList3 = [];
                                self.Reimbursement.ReimbursementDividingLines().forEach(function (ReimbursementDividing) {
                                    //var ReimbursementDividing = self.Reimbursement.ReimbursementDividingLines()[a];
                                    if (ReimbursementDividing.UIStatus() !== "New") {
                                        ReimbursementDividing.UIStatus("Delete");
                                        DeleteDataList3.push(ReimbursementDividing);
                                        self.Reimbursement.UIStatus("Modify");
                                    } else {
                                        console.log("ReimbursementDividing.UIStatus() === 'New'");
                                        console.log(self.Reimbursement.ReimbursementDividingLines());
                                    }
                                });
                                self.Reimbursement.ReimbursementDividingLines([]);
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


                    //分摊类型为全员分摊
                    self.changeShareType = function () {
                        if (!flagData()) {
                            return;
                        }
                        //这个方法是 分摊类型值发生改变的时候 调用的，首先 如果 分摊类型 改变为 全员分摊，获取所有人员进行分摊
                        if (self.Reimbursement.ShareType() === "All") {
                            self.Reimbursement.InvOrganizationCode("seajet");
                            self.Reimbursement.InvOrganizationName("总公司");
                            //self.AddApportionment('seajet');

                            self.IOOrderDisable(false);

                        } else {
                            self.Reimbursement.InvOrganizationCode(null);
                            self.Reimbursement.InvOrganizationName(null);
                            self.IOOrderDisable(true);
                            //如果 分摊类型 改变为 指定分摊，不管是从空变为指定，还是全员变为指定，清空分摊行表都是没有问题的，所以打开注释    --李枫
                            self.Reimbursement.ReimbursementDividingLines([]);
                        }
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
                                    for (var i in self.Reimbursement.ReimbursementDividingLines()) {
                                        var line = self.Reimbursement.ReimbursementDividingLines()[i];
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

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.Reimbursement.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/Reimbursement/GetRecords", self.Reimbursement.DocEntry());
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
                                            Count: parseFloat(line["数量"]),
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
                        self.Reimbursement.UIStatus("New");
                        self.Reimbursement.DocEntry(Common.Utilities.GetMaxDocEntry("Reimbursement"));
                        self.Reimbursement.CreatorId(app.user.userId());
                        self.Reimbursement.Creator(app.user.userName());
                        self.Reimbursement.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.Reimbursement.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        //如果不清除这三个字段，复制出来的单据会获取到被复制的单据的修改时间，修改人；申请单的凭单备注不可编辑，所以值不需要带过来
                        self.Reimbursement.Updator("");
                        self.Reimbursement.UpdatorId("");
                        self.Reimbursement.UpdateDate("");
                        self.Reimbursement.Remarks("");

                        self.Reimbursement.CompanyId(app.user.company());
                        self.Reimbursement.CompanyName(app.user.companyname());
                        self.Reimbursement.OrganizationCode(app.user.organization());
                        self.Reimbursement.OrganizationName(app.user.organizationname());

                        self.Reimbursement.Canceled("No");
                        self.Reimbursement.DocStatus("Open");
                        self.Reimbursement.FinalState("Waitting");
                        self.Reimbursement.Closed("No");
                        self.Reimbursement.Approve(null);
                        self.Reimbursement.ApproveStatus(null);
                        self.Reimbursement.ApprovalCount(null);
                        self.Reimbursement.ApproveNoteEntry(null);

                        for (var i = 0; i < self.Reimbursement.ReimbursementLines().length; i++) {
                            var line = self.Reimbursement.ReimbursementLines()[i];
                            line.UIStatus("New");
                        }
                        for (var i = 0; i < self.Reimbursement.ReimbursementRepaymentLines().length; i++) {
                            var line = self.Reimbursement.ReimbursementRepaymentLines()[i];
                            line.UIStatus("New");
                        }
                        //分摊
                        if (self.Reimbursement.ReimbursementType() === 'Share' && self.isDividing()) {
                            for (var i = 0; i < self.Reimbursement.ReimbursementDividingLines().length; i++) {
                                var line = self.Reimbursement.ReimbursementDividingLines()[i];
                                line.UIStatus("New");
                            }
                        } else {
                            self.Reimbursement.ReimbursementDividingLines([]);
                        }
                    } catch (e) {
                        app.message(e);
                    }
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
                            //先清空一下
                            obj.ShareType(null);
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
                                    if (!Common.Utilities.isEmpty(selectedData.ShareType)) {
                                        obj.ShareType(selectedData.ShareType);
                                        if (selectedData.Type !== 'Share') {
                                            obj.ShareType(null);
                                        }
                                        if (selectedData.ShareType === "All") {
                                            obj.InvOrganizationCode("seajet");
                                            obj.InvOrganizationName("总公司");
                                            //self.AddApportionment('seajet');
                                            self.IOOrderDisable(false);
                                        }
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.CostTypeType(null);
                                        obj.ShareType(null);
                                        obj.InvOrganizationCode(null);
                                        obj.InvOrganizationName(null);
                                        self.IOOrderDisable(true);
                                        self.Reimbursement.ReimbursementDividingLines([]);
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
                            //重新选择时清空一下之前的值
                            obj.ShareType(null);
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                obj.ShareType(null);
                                self.Reimbursement.ReimbursementDividingLines([]);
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
                                    if (!Common.Utilities.isEmpty(response.data[0].ShareType)) {
                                        obj.ShareType(response.data[0].ShareType);
                                        if (response.data[0].ShareType === "All") {
                                            obj.InvOrganizationCode("seajet");
                                            obj.InvOrganizationName("总公司");
                                            //self.AddApportionment('seajet');
                                            self.IOOrderDisable(false);
                                        }
                                    }
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.CostTypeType(null);
                                obj.ShareType(null);
                                obj.InvOrganizationCode(null);
                                obj.InvOrganizationName(null);
                                self.Reimbursement.ReimbursementDividingLines([]);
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
                            if (self.Reimbursement.ReimbursementType() === 'Person') {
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

                    /////////////费用类型（按发票项目选择）/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedReimbursementOrderEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { BracketOpenNum: 1, FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "XCFY", Relationship: "OR" },
                                    { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "SBFY", BracketCloseNum: 1, Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/V_Reimbursement/GetRecords",
                                    isSingle: true,
                                    title: "薪资明细",
                                    searchField: "名称",
                                    primaryKey: "DocEntry",
                                    init: {
                                        fields: [
                                            { name: "DocEntry", description: "代码", width: 70 },
                                            { name: "DocNum", description: "名称", width: 140 },
                                            { name: "CostTypeName", description: "费用类型", width: 140 },
                                            { name: "ReimbursementTypeName", description: "名称", width: 140 },
                                            { name: "ReimbursementAmount", description: "金额", width: 100 },
                                            { name: "Remarks", description: "备注", width: 140 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.ObjectType = ko.observable(entity.ObjectType);
                                        myself.DocEntry = ko.observable(entity.DocEntry);
                                        myself.DocNum = ko.observable(entity.DocNum);
                                        myself.CostTypeName = ko.observable(entity.CostTypeName);
                                        myself.ReimbursementTypeName = ko.observable(entity.ReimbursementTypeName);
                                        myself.ReimbursementAmount = ko.observable(entity.ReimbursementAmount);
                                        myself.Remarks = ko.observable(entity.Remarks);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds,
                                        Sorts: [{ FieldName: "CreateDate", type: "Descending" }]
                                    },
                                    selectedCallBack: function (selectedDatas) {

                                        selectedDatas.forEach(function (selectedData) {
                                            console.log(selectedData)

                                            self.ReimbursementLineGridView.addRow({
                                                DocEntry: self.Reimbursement.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Reimbursement.ReimbursementLines().concat(DeleteDataList)),
                                                Currency: "CNY",
                                                Count: 1,
                                                UIStatus: "New",
                                                ObjectType: "Reimbursement",
                                                BaseType: selectedData.ObjectType,
                                                BaseEntry: selectedData.DocEntry,
                                                ReimbursementTypeCode: selectedData.DocEntry,
                                                ReimbursementTypeName: selectedData.ReimbursementTypeName,
                                                Amount: selectedData.ReimbursementAmount,
                                                Remarks: selectedData.ReimbursementTypeName + " " + selectedData.Remarks,
                                            });

                                        });
                                        
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.BaseType(null);
                                            line.BaseEntry(null);
                                            line.ReimbursementTypeCode(null);
                                            line.ReimbursementTypeName(null);
                                            line.Amount(null);
                                            line.Remarks(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changeReimbursementOrderEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.BaseType(null);
                                    line.BaseEntry(null);
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    line.Amount(null);
                                    line.Remarks(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                                    { BracketOpenNum: 1, FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "XCFY", Relationship: "OR" },
                                    { FieldName: "CostTypeCode", Operation: "EQUAL", ConditionValue: "SBFY", BracketCloseNum: 1, Relationship: "AND" },
                                    { FieldName: "ReimbursementTypeName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                        Sorts: [{ FieldName: "CreateDate", type: "Descending" }]
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/V_Reimbursement/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.BaseType(response.data[0].ObjectType);
                                        line.BaseEntry(response.data[0].DocEntry);
                                        line.ReimbursementTypeCode(response.data[0].DocEntry);
                                        line.ReimbursementTypeName(response.data[0].ReimbursementTypeName);
                                        line.Amount(response.data[0].ReimbursementAmount);
                                        line.Remarks(response.data[0].Remarks);
                                    }
                                } else {
                                    line.BaseType(null);
                                    line.BaseEntry(null);
                                    line.ReimbursementTypeCode(null);
                                    line.ReimbursementTypeName(null);
                                    line.Amount(null);
                                    line.Remarks(null);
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
        return PrepaidExpenessViewModel;
    });
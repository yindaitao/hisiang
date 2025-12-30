require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CollectionModel: "Views/Models/CollectionModel",
        WriteOffForCollectionModel: "Views/Models/WriteOffForCollectionModel",
        JournalEntryViewViewModel: "Views/JournalEntry/JournalEntryViewViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'CollectionModel', 'WriteOffForCollectionModel', 'JournalEntryViewViewModel','FI_JournalEntry_ViewViewModel'],
    function (Enumerator, CollectionModel, WriteOffForCollectionModel, JournalEntryViewViewModel, FI_JournalEntry_ViewViewModel) {
        var CollectionViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "CollectionInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new CollectionModel();

            //列表1【收款开票明细】
            self.CollectionLineGridView = new MagicBox.GridView();
            //列表1【冲预付款】
            self.CollectionLineGridView1 = new MagicBox.GridView();
            //列表1【冲预收款】
            self.CollectionLineGridView2 = new MagicBox.GridView();
            //业务冲销明细Model
            var myDetailModel = new WriteOffForCollectionModel();
            //列表
            self.WriteOffForCollectionGridView = new MagicBox.GridView();
            //冲销明细
            self.WriteOffForCollectionList = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //收款核销
            self.Collection = new myModel.Collection({});

            //借款余额
            self.borrowBalance = ko.observable(0);
            //预收余额
            self.advanceReceiveBalance = ko.observable(0);

            self.InvoiceAmount = ko.observable(0);

            //合计计算
            self.sum = {
                amountTotal: ko.observable(0),
                //金额
                amount: ko.observable(0),
                //冲销明细
                writeOffPrepayment: ko.observable(0),
                writeOffPrepaymentTotal: ko.observable(0),
                //冲销预收明细
                writeOffAdvanceReceive: ko.observable(0),
                writeOffAdvanceReceiveTotal: ko.observable(0),
            }

           
            var flagData = ko.observable(false);
            var advanceReceiveBalanceflagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化【收款开票单据明细】
                        self.CollectionLineGridView.initializer({
                            objectName: "CollectionLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.CollectionSource,
                            models: self.Collection.CollectionSources,
                        });

                        //gridView1 初始化【预收款明细】
                        self.CollectionLineGridView2.initializer({
                            objectName: "CollectionLineGridView2",
                            tableId: self.modelId + "-gridview2",
                            isNavigator: false,
                            model: myModel.CollectionAdvanceReceiveLine,
                            models: self.Collection.CollectionAdvanceReceiveLines,
                        });

                        //gridView1 初始化【收款明细】
                        self.CollectionLineGridView1.initializer({
                            objectName: "CollectionLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.CollectionLine,
                            models: self.Collection.CollectionLines,
                        });

                        //gridView 初始化
                        self.WriteOffForCollectionGridView.initializer({
                            objectName: "WriteOffForCollectionGridView",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myDetailModel.WriteOffForCollection,
                            models: self.WriteOffForCollectionList,
                        });

                    }
                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Collection, "", self.Collection);
                                    OpenReceive(self.Collection.InvCompanyId());
                                    flagData(true);
                                    advanceReceiveBalanceflagData(true);
                                }
                                break;
                            case "Base"://关联的单据打开
                                {
                                    DocEntry = options.baseObject.BaseEntry();
                                    dataloading(DocEntry);
                                }
                                break;
                            default:// case "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;
                        }
                    }


                    //原币金额
                    self.Collection.FcMoney.subscribe(function (newValue) {
                        if (!Common.Utilities.isEmpty(newValue) && newValue !== 0) {
                            if (!Common.Utilities.isEmpty(self.Collection.ExchRate()) && self.Collection.ExchRate() !== 0) {
                                self.Collection.Amount(Number(newValue * self.Collection.ExchRate()).Digits2()); //收款金额=原币金额*兑换汇率
                            }
                        }
                       
                    });
                    //兑换汇率
                    self.Collection.ExchRate.subscribe(function (newValue) {
                        if (!Common.Utilities.isEmpty(newValue) && newValue !== 0) {
                            if (!Common.Utilities.isEmpty(self.Collection.FcMoney()) && self.Collection.FcMoney() !== 0) {
                                self.Collection.Amount(Number(newValue * self.Collection.FcMoney()).Digits2()); //收款金额=原币金额*兑换汇率
                            }
                        }
                    });

                    self.Collection.VatRate.subscribe(function (newValue) {
                      
                        Computing();
                    });
                    self.Collection.Amount.subscribe(function (newValue) {
                        Computing();
                    });

                  

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State1 = self.WriteOffForCollectionGridView.loading();
                        var State = self.CollectionLineGridView.loading();
                        var State2 = self.CollectionLineGridView1.loading();
                        var State3 = self.CollectionLineGridView2.loading();
                        if (flagData() === true && State === false && State1 === false && State2 === false && State3 === false) {
                            if (self.Collection.Canceled() === "Yes"//单据已取消
                                || self.Collection.DocStatus() === "Close"//单据已关闭
                                || (self.Collection.DocStatus() === "Open"
                                && self.Collection.Approve() === "Yes"
                                && self.Collection.ApproveStatus() !== 'Rejected')
                                || (self.Collection.UIStatus() !== "New"
                                && self.Collection.UIStatus() === "Orignal")
                            ) {
                                self.OrderDisable(true);
                            }//只要单据完结，都不可以修改
                            else if (self.Collection.FinalState() === 'Finish') {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager"
                                || (self.Collection.CreatorId() !== undefined && self.Collection.CreatorId().toString() === app.user.userId())) {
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

                            self.sum.amountTotal(0);
                            self.sum.writeOffPrepayment(0);
                            self.sum.writeOffPrepaymentTotal(0);
                            self.sum.writeOffAdvanceReceive(0);
                            self.sum.writeOffAdvanceReceiveTotal(0);
                            OpenReceive(self.Collection.InvCompanyId());

                            //来源单据明细
                            for (var i in self.Collection.CollectionSources()) {
                                var line = self.Collection.CollectionSources()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.amountTotal((self.sum.amountTotal() + Common.Convert.ToDouble(line.OpenAmount())).Digits2());
                                }
                            }
                            //冲预付款
                            for (var i in self.Collection.CollectionLines()) {
                                var line = self.Collection.CollectionLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffPrepayment((self.sum.writeOffPrepayment() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffPrepaymentTotal((self.sum.writeOffPrepaymentTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            //冲预收款
                            for (var i in self.Collection.CollectionAdvanceReceiveLines()) {
                                var line = self.Collection.CollectionAdvanceReceiveLines()[i];
                                if (line.UIStatus() !== "Delete") {
                                    self.sum.writeOffAdvanceReceive((self.sum.writeOffAdvanceReceive() + Common.Convert.ToDouble(line.TotalAmount())).Digits2());
                                    self.sum.writeOffAdvanceReceiveTotal((self.sum.writeOffAdvanceReceiveTotal() + Common.Convert.ToDouble(line.Amount())).Digits2());
                                }
                            }
                            self.sum.amount(0);//总冲销金额
                            ko.utils.arrayForEach(self.WriteOffForCollectionList(), function (item, index) {
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                            });

                            //记录状态
                            var uiStatus = self.Collection.UIStatus();
                            var status = self.Collection.Status();

                            //回写状态
                            self.Collection.UIStatus(uiStatus);
                            self.Collection.Status(status);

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
                    },

                };
                Common.Utilities.ajax("api/Collection/GetCollectionList", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        OpenReceive(response.data[0].InvCompanyId);
                        Common.Utilities.InitNewObject(myModel.Collection, response.data[0], self.Collection);
                        //表格加载数据
                        self.WriteOffForCollectionGridView.dataLoading({
                            url: "api/WriteOffForCollection/GetRecords",
                            model: myDetailModel.WriteOffForCollection,
                            models: self.WriteOffForCollectionList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "CollectionEntry", Operation: "EQUAL", ConditionValue: self.Collection.DocEntry(), Relationship: "AND" },
                                ],
                                Sorts: [
                                    { FieldName: "DocEntry", type: "Descending" }
                                ]
                            },
                        });
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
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

            //计算税额
            var Computing = function () {
                var State1 = self.WriteOffForCollectionGridView.loading();
                var State = self.CollectionLineGridView.loading();
                var State2 = self.CollectionLineGridView1.loading();
                var State3 = self.CollectionLineGridView2.loading();
                if (flagData() === true && State === false && State1 === false && State2 === false && State3 === false) {
                    var vatRate = Number(self.Collection.VatRate()).Digits2();
                    var AmountBefVat = Number(self.Collection.Amount() / (1 + vatRate )).Digits2();
                    self.Collection.AmountVat(Number(self.Collection.Amount() - AmountBefVat).Digits2());

                }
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
                            app.CollectionClose(args);
                        }
                    });
                }
                else {
                    app.CollectionClose(args);
                }
            };

            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    switch (value.ObjectType()) {
                        case "报销单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Reimbursement",
                                BusinessObjectType: requirejs("ReimbursementViewModel"),
                                html: "Views/Reimbursement/Reimbursement.html",
                                baseObject: value
                            };
                            break;

                        default:
                    }
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.Closed("No");
                bindUIModel.DocStatus("Open");
                //bindUIModel.Approve("Yes");
                //bindUIModel.ApproveStatus("Approved");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Collection"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.PayDate((new Date()).format("yyyy-MM-dd"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                //bindUIModel.InvOrganizationCode(app.user.organization());
                //bindUIModel.InvOrganizationName(app.user.organizationname());
                bindUIModel.BaseType("-999");
                bindUIModel.BaseEntry("-999");


                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" },
                        ]
                    },

                };
                Common.Utilities.ajax("api/Initialize/GetInitialize", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {

                        bindUIModel.InvOrganizationCode(response.data[0].CollDefaultOrgCode);
                        bindUIModel.InvOrganizationName(response.data[0].CollDefaultOrgName);
                    }
                }, function (error) {
                    app.message(error);
                });

            };

            //事件处理
            {
                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Collection, "", self.Collection);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //删除事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Collection.Canceled("Yes");
                                self.Collection.FinalState("Finish");
                                self.Collection.UpdatorId(app.user.userId());
                                self.Collection.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Collection.UIStatus("Modify");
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
                                if (Common.Utilities.isEmpty(self.Collection.VoucherNo()) && self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.PayDate())) {
                                    self.Collection.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.Collection.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.Collection.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.CostTypeCode())) {
                                    app.message("请选择费用类型");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.InvCompanyId())) {
                                    app.message("请选择所属分公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Collection.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                if (self.Collection.CollectionLines().length > 0) {
                                    if (self.sum.writeOffPrepaymentTotal() != self.Collection.Amount()) {
                                        app.message("收预付款时，收款金额必须等于预付款冲销金额");
                                        return false;
                                    }
                                }
                                //验证明细内容-来源单据明细
                                {
                                    self.InvoiceAmount(0);
                                    var isNull1 = false;
                                    $.each(self.Collection.CollectionSources(), function (index, data) {
                                        if (data.UIStatus() !== "Delete") {
                                            self.InvoiceAmount(self.InvoiceAmount() + data.Amount());
                                        }
                                    });
                                     //收款开票模块还没有正式开始使用，所以先注释掉
                                    //if (parseInt(self.Collection.Amount()) !== parseInt(self.InvoiceAmount()) && self.Collection.Invoice() === 'Yes') {
                                    //    app.message("收款金额和开票金额不符，请检查");
                                    //    return false;
                                    //}
                                }
                                //验证明细内容 - 冲预付款
                                console.log(self.Collection.Amount());
                                console.log(self.sum.writeOffPrepaymentTotal());
                                if (self.Collection.Amount() - self.sum.writeOffPrepaymentTotal() !== 0 && self.Collection.BaseEntry === "-999") {
                                    app.message("预付款总额与收款金额不符");
                                    return false;
                                }

                                //if (self.Collection.Amount() > 0 && self.Collection.CollectionType() === 'NoNeedPay') {
                                //    app.message("需要支付的金额不为零，不能选择无需支付");
                                //    self.Collection.CollectionType("");
                                //    return false;
                                //}
                                app.loading(true);
                                self.Collection.Canceled("No");
                                self.Collection.Closed("Yes");
                                self.Collection.DocStatus("Close");
                                self.Collection.UpdatorId(app.user.userId());
                                self.Collection.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Collection.FinalState("Finish");
                                if (self.Collection.UIStatus() !== 'New') {
                                    self.Collection.UIStatus("Modify");
                                }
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
                            if (self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                if (Common.Utilities.isEmpty(self.Collection.BankName())) {
                                    app.message("请选择受理银行！");
                                    return false;
                                }
                            }
                            if (Common.Utilities.isEmpty(self.Collection.VoucherNo()) && self.Collection.Amount() > 0 && self.Collection.CollectionType() !== 'NoNeedPay') {
                                app.message("凭证号不能为空！");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Collection.PayDate())) {
                                self.Collection.PayDate((new Date()).format("yyyy-MM-dd"));
                            }
                            
                            if (Common.Utilities.isEmpty(self.Collection.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Collection.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Collection.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.Collection.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                            if (self.Collection.CollectionLines().length > 0) {
                                if (self.sum.writeOffPrepaymentTotal() != self.Collection.Amount()) {
                                    app.message("收预付款时，收款金额必须等于预付款冲销金额");
                                    return false;
                                }
                            }
                            
                         
                             //收款开票模块还没有正式开始使用，所以先注释掉
                            //if (self.Collection.Invoice() === 'Yes') {
                            //    //发票明细
                            //    var InvoiceAmount = ko.observable(0);
                            //    for (var i in self.Collection.CollectionSources()) {
                            //        var line = self.Collection.CollectionSources()[i];
                            //        if (line.UIStatus() !== "Delete") {
                            //            InvoiceAmount += line.Amount;
                            //        }
                            //    }
                            //    if (parseInt(self.Collection.Amount()) !== parseInt(self.InvoiceAmount())) {
                            //        app.message("收款金额和开票金额不符，请检查");
                            //        return false;
                            //    }
                            //}
                        }

                        //if (self.isSave()) {
                        //    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        //        if (result) {
                        //            app.CollectionClose(args);
                        //        }
                        //    });
                        //}
                        //else {
                        //    app.CollectionClose(args);
                        //}

                        //提示收款总额跟冲抵金额不一致
                        if (self.Collection.CollectionAdvanceReceiveLines().length > 0) {
                            if (self.sum.writeOffAdvanceReceiveTotal() !== Number(self.Collection.Amount())) {
                                if (self.sum.writeOffAdvanceReceiveTotal() > self.Collection.Amount()) {
                                    app.message("核销金额不能超过收款总额，请检查");
                                    return false;
                                }
                                var handlingMethod = function (result) {
                                    if (result) {
                                        self.DoSave();
                                    }
                                }
                                app.message("收款金额与冲预收核销金额不一致，是否继续保存？", "YesNo", handlingMethod);
                            }
                            else {
                                self.DoSave();
                            }
                        }
                        else {
                            self.DoSave();
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Collection.Approve("Yes");
                        self.Collection.ApproveStatus("Pending");
                        self.Collection.ApprovalCount(Common.Convert.ToInt(self.Collection.ApprovalCount()) + 1);
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批过程
                self.approveProcessEvent = function () {
                    try {
                        var criteria = {
                            approveNoteEntry: self.Collection.ApproveNoteEntry()
                        };
                        Common.BusinessLogic.approveFlow(criteria);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //审批意见
                self.approveComments = function () {
                    try {
                        Common.BusinessLogic.ApproveComments("api/Collection/GetCollectionList", self.Collection.DocEntry());
                    } catch (e) {
                        app.message(e);
                    }
                };


                //执行保存
                self.DoSave = function () {

                    //子对象删除行处理
                    DeleteDataList.forEach(function (line) {
                        self.Collection.CollectionSources().push(line);
                    });

                    //子对象删除行处理
                    DeleteDataList1.forEach(function (line) {
                        self.Collection.CollectionLines().push(line);
                    });

                    //子对象删除行处理
                    DeleteDataList2.forEach(function (line) {
                        self.Collection.CollectionAdvanceReceiveLines().push(line);
                    });

                    //收款金额-税费
                    //self.Collection.OpenAmount(self.Collection.Amount() - self.sum.writeOffPrepaymentTotal());
                    self.Collection.OpenAmount(self.Collection.Amount() - self.Collection.AmountVat());
                    console.log(self.Collection.OpenAmount());

                    Common.Utilities.ajax("api/Collection/Save", ko.toJSON(self.Collection),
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
                                    options.Models.splice(0, 0, new myModel.Collection(response.data));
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

                //下拉款值改变时，将分摊明细表清空
                self.selectChange = function (value) {
                    try {
                        if (value !== "Person") {//不是私人费用，清空私人费用姓名
                            self.Collection.EmployeePersonId("");
                            self.Collection.EmployeePersonName("");
                        }

                    } catch (e) {
                        app.message(e);
                    }
                }

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Collection.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Collection.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打开详情
                self.openPayment = function () {
                    try {
                        //ToDo
                        app.loading(true);
                        var args = {};
                        self.Payment = new myModel.Collection({});
                        self.Payment.DocEntry(self.Collection.BaseEntry());
                        switch (self.Collection.BaseType()) {
                            case "Payment":
                                args = {
                                    app: app,
                                    Method: "Search",
                                    BusinessObjectName: "Payment",
                                    BusinessObjectType: requirejs("PaymentViewModel"),
                                    html: "Views/Payment/Payment.html",
                                    baseObject: self.Payment
                                };
                                break;
                            default:
                        }
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };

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

                //gridview(收款开票单据)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newSourceEvent = function () {
                        try {
                            var self = this;
                            var conds = [
                                { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                { FieldName: "OpenAmount", Operation: "GRATER_THAN", ConditionValue: "0", Relationship: "AND" },
                                { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.Collection.BPCode(), Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/ReceiptInvoice/GetRecords",
                                isSingle: false,
                                title: "收款开票单据",
                                searchField: "名称",
                                primaryKey: "DocEntry",
                                init: {
                                    fields: [
                                        { name: "ObjectType", description: "单据类型", width: 100 },
                                        { name: "DocEntry", description: "开票单号", width: 100 },
                                        { name: "Amount", description: "开票金额", width: 100 },
                                        { name: "OpenAmount", description: "未清金额", width: 100 },
                                        { name: "Remarks", description: "备注", width: 100 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ObjectType = ko.observable(entity.ObjectType);
                                    myself.DocEntry = ko.observable(entity.DocEntry);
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
                                        self.CollectionLineGridView.addRow({
                                            DocEntry: self.Collection.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Collection.CollectionSources().concat(DeleteDataList)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            Amount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Remarks: selectedData.Remarks,
                                            UIStatus: "New"
                                        }, false);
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

                    //删除行
                    self.deleteSourceEvent = function () {
                        try {
                            var line = self.CollectionLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Collection.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(冲销明细)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        try {
                            var conds = [];
                            if (self.Collection.InvCompanyId() !== "100") {//海翔工会
                                conds.push({ FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" })
                            }
                            if (!Common.Utilities.isEmpty(self.Collection.BPCode())) {
                                conds.push({ FieldName: "BPCode", Operation: "EQUAL", ConditionValue: self.Collection.BPCode(), Relationship: "AND" })
                            }
                            var args = {
                                url: "api/PePrePayment/GetOpenPrepayList",
                                isSingle: false,
                                title: "未清的预付款单",
                                searchField: "预付款单号",
                                primaryKey: "DocNum",
                                init: {
                                    fields: [
                                        { name: "DocNum", description: "预付款单号", width: 100 },
                                        { name: "CreateDate", description: "付款日期", width: 80 },
                                        { name: "Amount", description: "预付款金额", width: 100 },
                                        { name: "OpenCollAmount", description: "未核销金额", width: 100 },
                                        { name: "Remarks", description: "付款用途", width: 100 },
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
                                        if (self.Collection.Amount() <= selectedData.OpenCollAmount && self.Collection.CollectionLines().length === 0) {
                                            amount = self.Collection.Amount();
                                        } else {
                                            if (self.Collection.Amount() - self.sum.writeOffPrepaymentTotal() > selectedData.OpenCollAmount) {
                                                amount = selectedData.OpenCollAmount;
                                            } else if (self.Collection.Amount() - self.sum.writeOffPrepaymentTotal() <= selectedData.OpenCollAmount) {
                                                amount = (self.Collection.Amount() - self.sum.writeOffPrepaymentTotal()).Digits2();
                                            }
                                        }
                                        self.CollectionLineGridView1.addRow({
                                            DocEntry: self.Collection.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Collection.CollectionLines().concat(DeleteDataList1)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Collection.CollectionLines().concat(DeleteDataList1)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            BaseNum: selectedData.DocNum,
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
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.CollectionLineGridView1.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList1.push(line);
                                self.Collection.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionLineGridView1.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview(冲销明细)添加行删除行处理---预收款
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newLineEvent2 = function () {
                        try {
                            var InvCompanyId = self.Collection.InvCompanyId();
                            var conds = [
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: InvCompanyId, Relationship: "AND" },
                            ];
                            var args = {
                                url: "api/AdvanceReceive/GetOpenReceiveList",
                                isSingle: false,
                                title: "未清的预收款单",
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
                                        var amount = self.Collection.Amount();
                                        self.CollectionLineGridView2.addRow({
                                            DocEntry: self.Collection.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.Collection.CollectionAdvanceReceiveLines().concat(DeleteDataList2)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.Collection.CollectionAdvanceReceiveLines().concat(DeleteDataList2)),
                                            BaseType: selectedData.ObjectType,
                                            BaseEntry: selectedData.DocEntry,
                                            TotalAmount: selectedData.Amount,
                                            OpenAmount: selectedData.OpenAmount,
                                            Amount: self.Collection.Amount(),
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
                    self.deleteLineEvent2 = function () {
                        try {
                            var line = self.CollectionLineGridView2.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList2.push(line);
                                self.Collection.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.CollectionLineGridView2.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //银行水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.Collection.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.OtherCash = ko.observable(false);
                self.CollectionTypeChangeEvent = function (value) {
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


                //财务记账
                //self.jouranlAccountEvent = function () {
                //    try {
                //        app.loading(true);
                //        var args = {
                //            modelForm: true,
                //            app: app,
                //            Method: "Search",
                //            BusinessObjectName: "JournalEntryView",
                //            BusinessObjectType: JournalEntryViewViewModel,
                //            html: "Views/JournalEntry/JournalEntryView.html",
                //            Models: null,
                //            baseObject: self.Collection,
                //            callback: function (value) {
                //                dataloading(value);
                //            }
                //        };
                //        Common.Utilities.show(args);
                //    } catch (e) {
                //        app.message(e);
                //    }
                //}
                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.Collection.IsJE() === 'Yes') {
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.Collection,
                                baseTemplate: null,
                                callback: function (value) {
                                    dataloading(value);
                                }
                            };
                            Common.Utilities.show(args);
                            return;
                        }
                        var conds = [
                            { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Collection', Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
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
                                    baseOrder: self.Collection,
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
                    } catch (e) {
                        app.message(e);
                    }
                };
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
                            var args = {};
                          /*  if (obj.CustType() === 'BranchOffice') {*/
                                console.log("内部往来");
                                args = {
                                    url: "api/BusinessPartner/GetRecords",
                                    isSingle: true,
                                    title: "公司",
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
                           // }
                            //else if (obj.CustType() === 'OtherOffice') {
                            //    args = {
                            //        url: "api/Customer/GetRecords_NoAu",
                            //        isSingle: true,
                            //        title: "客户公司",
                            //        searchField: "公司名称",
                            //        primaryKey: "CustName",
                            //        init: {
                            //            fields: [
                            //                { name: "CustCode", description: "公司编码", width: 80 },
                            //                { name: "ShortName", description: "公司简称", width: 120 },
                            //                { name: "CustName", description: "公司名称", width: 250 }
                            //            ]
                            //        },
                            //        model: function (entity) {
                            //            var myself = this;
                            //            myself.Choosed = ko.observable(false);
                            //            myself.CustCode = ko.observable(entity.CustCode);
                            //            myself.CustName = ko.observable(entity.CustName);
                            //            myself.ShortName = ko.observable(entity.ShortName);
                            //        },
                            //        searchCriteria: {
                            //            LoadChildren: "NoLoad",
                            //            Conditions: conds
                            //        },
                            //        selectedCallBack: function (selectedData) {
                            //            obj.BPCode(selectedData.CustCode);
                            //            obj.BPName(selectedData.CustName);

                            //            var crib = {
                            //                type: "Search",
                            //                Parameter: {
                            //                    RowsPerPage: 1,
                            //                    PageIndex: 1,
                            //                    Conditions: [
                            //                        { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                            //                    ],
                            //                },
                            //            };

                            //            Common.Utilities.ajax("api/Customer/GetRecords_NoAu", JSON.stringify(crib), function (res) {
                            //                if (res.RecordCount >= 1) {
                            //                    obj.Bank(res.data[0].CustomerInvoices[0].Bank);
                            //                    obj.AccountName(res.data[0].CustomerInvoices[0].Name);
                            //                    obj.AccountCode(res.data[0].CustomerInvoices[0].Account);
                            //                } else {
                            //                    obj.Bank(null);
                            //                    obj.AccountName(null);
                            //                    obj.AccountCode(null);
                            //                }
                            //            }, function (error) {
                            //                app.message(error);
                            //            });

                            //        },
                            //        noSelectedValueCallBack: function () {
                            //            if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                            //                obj.BPCode(null);
                            //                obj.BPName(null);
                            //            }
                            //        }
                            //    };
                            //}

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
                            var conditions = [];
                            var criteria = {};

                            if (obj.CustType() === 'BranchOffice') {
                                conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "BPName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                criteria = {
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
                            } else if (obj.CustType() === 'OtherOffice') {
                                conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "CustName", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var responsel = Common.Utilities.ajaxAsync("api/Customer/GetRecords", criteria);
                                if (responsel.RecordCount >= 1) {
                                    if (responsel.RecordCount === 1) {
                                        obj.BPCode(responsel.data[0].CustCode);
                                        obj.BPName(responsel.data[0].CustName);

                                        var cril = {
                                            type: "Search",
                                            Parameter: {
                                                RowsPerPage: 1,
                                                PageIndex: 1,
                                                Conditions: [
                                                    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                                ],
                                            },
                                        };

                                        Common.Utilities.ajax("api/Customer/GetRecords", JSON.stringify(cril), function (res) {
                                            if (res.RecordCount >= 1) {
                                                obj.Bank(res.data[0].CustomerInvoices[0].Bank);
                                                obj.AccountName(res.data[0].CustomerInvoices[0].Name);
                                                obj.AccountCode(res.data[0].CustomerInvoices[0].Account);
                                            } else {
                                                obj.Bank(null);
                                                obj.AccountName(null);
                                                obj.AccountCode(null);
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
                            var args = {};
                            if (obj.CustType() === 'BranchOffice') {
                                var conds = [
                                    { FieldName: "BPCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds = conditions;
                                }
                                args = {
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
                            } else if (obj.CustType() === 'OtherOffice') {
                                var conds1 = [
                                    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                if (conditions) {
                                    conds1 = conditions;
                                }
                                args = {
                                    url: "api/Customer/GetCustomerAccounts",
                                    isSingle: true,
                                    title: "发票抬头",
                                    searchField: "发票抬头",
                                    primaryKey: "Name",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "发票抬头", width: 120 },
                                            { name: "Bank", description: "开户行", width: 120 },
                                            { name: "Account", description: "银行账号", width: 180 }
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Name = ko.observable(entity.Name);
                                        myself.Bank = ko.observable(entity.Bank);
                                        myself.Account = ko.observable(entity.Account);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds1
                                    },
                                    selectedCallBack: function (selectedData) {
                                        obj.Bank(selectedData.Bank);
                                        obj.AccountName(selectedData.Name);
                                        obj.AccountCode(selectedData.Account);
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
                            }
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
                            if (obj.CustType() === 'BranchOffice') {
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
                            } else if (obj.CustType() === 'OtherOffice') {
                                var conditionso = [
                                    { FieldName: "CustCode", Operation: "EQUAL", ConditionValue: obj.BPCode(), Relationship: "AND" },
                                ];
                                //获取执行人
                                var criteriao = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditionso,
                                    },
                                };
                                var responseo = Common.Utilities.ajaxAsync("api/Customer/GetCustomerAccounts", criteriao);
                                if (responseo.RecordCount >= 1) {
                                    if (responseo.RecordCount === 1) {
                                        obj.Bank(res.data[0].Bank);
                                        obj.AccountName(res.data[0].Name);
                                        obj.AccountCode(res.data[0].Account);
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
                    self.selectedBankNameEvent = function (conditions) {
                        try {

                            if (Common.Utilities.isEmpty(self.Collection.CollectionType())) {
                                app.message("请选择付款的方式");
                                return;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.Collection.CollectionType() === "Company") {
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
                                searchField: "简码",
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
                                    myself.VoucherRoleI = ko.observable(Bank.VoucherRoleI);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Collection.BankCode(selectedData.Code);
                                    self.Collection.BankName(selectedData.BankName);
                                    self.Collection.BankAccount(selectedData.Account);
                                    self.Collection.CommiessionCurrency(selectedData.Currency);
                                    self.Collection.VoucherNo(selectedData.VoucherRoleI);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Collection.BankCode(null);
                                        self.Collection.BankName(null);
                                        self.Collection.BankAccount(null);
                                        self.Collection.CommiessionCurrency(null);
                                        self.Collection.VoucherNo(null);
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

                            if (Common.Utilities.isEmpty(self.Collection.CollectionType())) {
                                self.Collection.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.Collection.BankCode(null);
                                self.Collection.BankName(null);
                                self.Collection.BankAccount(null);
                                self.Collection.CommiessionCurrency(null);
                                self.Collection.VoucherNo(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Collection.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Collection.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Collection.CollectionType() === "Company") {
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
                                    self.Collection.BankCode(response.data[0].Code);
                                    self.Collection.BankName(response.data[0].BankName);
                                    self.Collection.BankAccount(response.data[0].Account);
                                    self.Collection.CommiessionCurrency(response.data[0].Currency);
                                    self.Collection.VoucherNo(response.data[0].VoucherRoleO);
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Collection.BankCode(null);
                                self.Collection.BankName(null);
                                self.Collection.BankAccount(null);
                                self.Collection.CommiessionCurrency(null);
                                self.Collection.VoucherNo(null);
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
                            if (self.Collection.ReimbursementType() === 'Person') {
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

                }
            }


        };
        return CollectionViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BorrowModel: "Views/Models/BorrowModel",
        WriteOffForBorrowModel: "Views/Models/WriteOffForBorrowModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel",
    },
});
define(['Enumerator', 'BorrowModel', 'WriteOffForBorrowModel', 'ChooseFormList','FI_JournalEntry_ViewViewModel'],
    function (Enumerator, BorrowModel, WriteOffForBorrowModel, ChooseFormList, FI_JournalEntry_ViewViewModel) {
        var BorrowViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "BorrowInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new BorrowModel();

            //业务冲销明细Model
            var myDetailModel = new WriteOffForBorrowModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Borrow = new myModel.Borrow({});

            //列表
            self.WriteOffForBorrowGridView = new MagicBox.GridView();

            //冲销明细
            self.WriteOffForBorrowList = ko.observableArray();


            //合计数据
            self.sum = {
                //金额
                amount: ko.observable(0),
            };

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.WriteOffForBorrowGridView.initializer({
                        objectName: "WriteOffForBorrowGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myDetailModel.WriteOffForBorrow,
                        models: self.WriteOffForBorrowList,
                    });
                    var DocEntry = 0;
                    switch (options.Method) {
                        case "Search"://列表页打开
                            {
                                DocEntry = options.baseObject.DocEntry();
                            }
                            break;
                        case "Base"://关联的单据打开
                            {
                                DocEntry = options.baseObject.BaseEntry();
                            }
                            break;
                    }
                    //初始化数据
                    dataloading(DocEntry);


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WriteOffForBorrowGridView.loading();
                        if (flagData() === true && State === false) {
                            if (self.Borrow.Canceled() === "Yes"//单据已取消
                                || self.Borrow.DocStatus() === "Close"//单据已关闭
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });

                    //总计金额
                    {
                        ko.computed(function () {
                            self.sum.amount(0);//总冲销金额
                            ko.utils.arrayForEach(self.WriteOffForBorrowList(), function (item, index) {
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                            });
                        });
                    }

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            //加载数据
            var dataloading = function (value) {
                var DocEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            //{ FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() }
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: DocEntry }
                        ]
                    }
                };
                Common.Utilities.ajax("api/Borrow/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Borrow, response.data[0], self.Borrow);

                        //表格加载数据
                        self.WriteOffForBorrowGridView.dataLoading({
                            url: "api/WriteOffForBorrow/GetRecords",
                            model: myDetailModel.WriteOffForBorrow,
                            models: self.WriteOffForBorrowList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "BorrowEntry", Operation: "EQUAL", ConditionValue: self.Borrow.DocEntry(), Relationship: "AND" },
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

            //关闭
            self.closing = function (data, event) {
                self.isSave(false);
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.BorrowClose(args);
                        }
                    });
                }
                else {
                    app.BorrowClose(args);
                }
            };

            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    console.log("&&&&&&&&&&");
                    console.log(value);
                    switch (value.ObjectType()) {
                        case "报销申请":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ReimbursementRequest",
                                BusinessObjectType: requirejs("ReimbursementRequestViewModel"),
                                html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                                baseObject: value
                            };
                            break;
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
                        case "差旅报销申请":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BusinessTravelRequest",
                                BusinessObjectType: requirejs("BusinessTravelRequestViewModel"),
                                html: "Views/BusinessTravelRequest/BusinessTravelRequest.html",
                                baseObject: value
                            };
                            break;
                        case "差旅报销单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BusinessTravel",
                                BusinessObjectType: requirejs("BusinessTravelViewModel"),
                                html: "Views/BusinessTravel/BusinessTravel.html",
                                baseObject: value
                            };
                            break;
                        case "还款申请":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "RepaymentRequest",
                                BusinessObjectType: requirejs("RepaymentRequestViewModel"),
                                html: "Views/RepaymentRequest/RepaymentRequest.html",
                                baseObject: value
                            };
                            break;
                        case "还款单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Repayment",
                                BusinessObjectType: requirejs("RepaymentViewModel"),
                                html: "Views/Repayment/Repayment.html",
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

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Borrow.Canceled("Yes");
                                //self.Borrow.ApproveStatus("Rejected");
                                self.Borrow.FinalState("Finish");
                                //self.Borrow.UpdatorId(app.user.userId());
                                //self.Borrow.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.Borrow.UIStatus("Modify");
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
                                if (Common.Utilities.isEmpty(self.Borrow.VoucherNo()) && self.Borrow.OpenAmount() > 0) {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.PayDate())) {
                                    self.Borrow.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.BankName())) {
                                    app.message("请选择受理银行！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.Amount())) {
                                    app.message("请输入金额");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.CostTypeName())) {
                                    app.message("请输选择费用类型");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.BackDate())) {
                                    app.message("请输选择还款日期");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.InvCompanyName())) {
                                    app.message("请输选择所属公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.Borrow.InvOrganizationName())) {
                                    app.message("请输选择所属部门");
                                    return false;
                                }
                                app.loading(true);
                                self.Borrow.Canceled("No");
                                self.Borrow.Closed("Yes");
                                self.Borrow.DocStatus("Close");
                                self.Borrow.FinalState("Finish");
                                self.Borrow.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.Borrow.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.PayType())) {
                            app.message("请选择支付方式");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.CostTypeName())) {
                            app.message("请输选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.BackDate())) {
                            app.message("请输选择还款日期");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.InvCompanyName())) {
                            app.message("请输选择所属公司");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Borrow.InvOrganizationName())) {
                            app.message("请输选择所属部门");
                            return false;
                        }

                        self.Borrow.OpenAmount(self.Borrow.Amount());
                        Common.Utilities.ajax("api/Borrow/Save", ko.toJSON(self.Borrow),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    console.log("保存");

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
                                dataloading();
                            },
                            //执行错误
                            function (e) {
                                dataloading();
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.message(e);
                    }
                };

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Borrow.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Borrow.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.Borrow.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //现金支付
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
                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.Borrow.IsJE() === 'Yes') {
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.Borrow,
                                baseTemplate: null,
                                callback: function (value) {
                                    dataloading(value);
                                }
                            };
                            Common.Utilities.show(args);
                            return;
                        }
                        var conds = [
                            { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'Borrow', Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Borrow.InvCompanyId(), Relationship: "AND" },//记账公司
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
                                    baseOrder: self.Borrow,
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

            //漏斗选择字段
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

                /////////////选择部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.OrganizationParentEvent = function () {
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
                                        self.Borrow.InvOrganizationCode(line.code());
                                        self.Borrow.InvOrganizationName(line.name());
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
                }

                ////////////银行//////////////////////////////////////////////////////////
                {
                    //获取银行
                    self.selectedBankNameEvent = function (conditions, arg1, arg2, arg3) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.Borrow.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];
                            if (self.Borrow.IsPettyCash() === "Yes") {
                                conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                if (self.Borrow.PaymentType() === "Company") {
                                    conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                                } else {
                                    conds.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                                }
                            }
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "请选择银行",
                                searchField: "名称",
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
                                    self.Borrow.BankCode(selectedData.Code);
                                    self.Borrow.BankName(selectedData.BankName);
                                    self.Borrow.BankAccount(selectedData.Account);
                                    self.Borrow.CommiessionCurrency(selectedData.Currency);
                                    self.Borrow.VoucherNo(selectedData.VoucherRoleO);
                                    self.Borrow.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Borrow.BankCode(null);
                                        self.Borrow.BankName(null);
                                        self.Borrow.BankAccount(null);
                                        self.Borrow.CommiessionCurrency(null);
                                        self.Borrow.VoucherNo(null);
                                        self.Borrow.PayDate(null);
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
                            if (Common.Utilities.isEmpty(value)) {
                                self.Borrow.BankCode(null);
                                self.Borrow.BankName(null);
                                self.Borrow.BankAccount(null);
                                self.Borrow.CommiessionCurrency(null);
                                self.Borrow.VoucherNo(null);
                                self.Borrow.PayDate(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.Borrow.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.Borrow.PaymentType() === "Company") {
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
                                    self.Borrow.BankCode(response.data[0].Code);
                                    self.Borrow.BankName(response.data[0].BankName);
                                    self.Borrow.BankAccount(response.data[0].Account);
                                    self.Borrow.CommiessionCurrency(response.data[0].Currency);
                                    self.Borrow.VoucherNo(response.data[0].VoucherRoleO);
                                    self.Borrow.PayDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Borrow.BankCode(null);
                                self.Borrow.BankName(null);
                                self.Borrow.BankAccount(null);
                                self.Borrow.CommiessionCurrency(null);
                                self.Borrow.VoucherNo(null);
                                self.Borrow.PayDate(null);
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
                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                        obj.PettyCashFromCode(null);
                                        obj.PettyCashFromName(null);
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
                                        obj.IsPettyCash(null);
                                        obj.PettyCashFromCode(null);
                                        obj.PettyCashFromName(null);
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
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
                                obj.IsPettyCash(null);
                                obj.PettyCashFromCode(null);
                                obj.PettyCashFromName(null);
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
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
                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                        obj.PettyCashFromCode(null);
                                        obj.PettyCashFromName(null);
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
                                    }
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
                                obj.IsPettyCash(null);
                                obj.PettyCashFromCode(null);
                                obj.PettyCashFromName(null);
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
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

                /////////////备用金来源账户/////////////////////////////////////////////////////////
                {
                    //获取备用金账户
                    self.selectPettyCashFromEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 },
                                        { name: "UserName", description: "开户名", width: 250 },
                                        { name: "Account", description: "账号", width: 250 },
                                        { name: "BankName", description: "银行", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                    myself.UserName = ko.observable(entity.UserName);
                                    myself.Account = ko.observable(entity.Account);
                                    myself.BankName = ko.observable(entity.BankName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.PettyCashFromCode(selectedData.Code);
                                    obj.PettyCashFromName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PettyCashFromCode(null);
                                        obj.PettyCashFromName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changePettyCashFromEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PettyCashFromCode(null);
                                obj.PettyCashFromName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PettyCashFromCode(response.data[0].Code);
                                    obj.PettyCashFromName(response.data[0].Name);
                                } else {
                                    self.selectPettyCashFromEvent(obj, conditions);
                                }
                            } else {
                                obj.PettyCashFromCode(null);
                                obj.PettyCashFromName(null);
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

                /////////////备用金账户/////////////////////////////////////////////////////////
                {
                    //获取备用金账户
                    self.selectPettyCashNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Bank/GetRecords",
                                isSingle: true,
                                title: "费用类型",
                                searchField: "费用名称",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.PettyCashCode(selectedData.Code);
                                    obj.PettyCashName(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.PettyCashCode(null);
                                        obj.PettyCashName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //备用金账户的值改变时触发
                    self.changePettyCashNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                            var response = Common.Utilities.ajaxAsync("api/Bank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.PettyCashCode(response.data[0].Code);
                                    obj.PettyCashName(response.data[0].Name);
                                } else {
                                    self.selectPettyCashNameEvent(obj, conditions);
                                }
                            } else {
                                obj.PettyCashCode(null);
                                obj.PettyCashName(null);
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

        };

        return BorrowViewModel;
    });
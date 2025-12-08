require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementModel: "Views/Models/ReimbursementModel",
        JournalEntryViewViewModel: "Views/JournalEntry/JournalEntryViewViewModel",
    },
});
define(['Enumerator', 'ReimbursementModel', 'JournalEntryViewViewModel'],
    function (Enumerator, ReimbursementModel, JournalEntryViewViewModel) {
        var batchFinalViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "ReimbursementInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ReimbursementModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            self.ReimbursementList = ko.observableArray();
            //列表
            self.ReimbursementListGridView = new MagicBox.GridView();

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //收款核销
            self.Reimbursement = new myModel.Reimbursement({});

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                //gridView 初始化
                self.ReimbursementListGridView.initializer({
                    objectName: "ReimbursementListGridView",
                    tableId: self.modelId + "-gridview",
                    isNavigator: true,
                });

                //初始化数据
                dataloading();

                //gridView 加载数据状态
                ko.computed(function () {
                    var State = self.ReimbursementListGridView.loading();
                    if (State === false)
                        app.loading(false);
                    else
                        app.loading(true);
                });

                //gridView 加载数据
                self.ReimbursementListGridView.dataLoading({
                    url: "api/Reimbursement/GetRecords",
                    model: myModel.Reimbursement,
                    models: self.ReimbursementList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: [
                            { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                            { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                            { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                        ],
                        Sorts: [
                            { FieldName: "DocEntry", type: "Descending" }
                        ]
                    },
                });
            };

            var dataloading = function (value) {
                CreateNewObject(myModel.Reimbursement, "", self.Reimbursement);
            }
            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(1);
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
                //全选及完结事件
                {
                    self.AllSelectedCheckbox = ko.observable("No");
                    self.selectedList = ko.observableArray();
                    //全选操作
                    self.allSelectedEvent = function (obj, element, context) {
                        try {
                            if (self.AllSelectedCheckbox() === "Yes") {
                                for (var i in self.ReimbursementList()) {
                                    var line = self.ReimbursementList()[i];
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
                            console.log("选择了" + self.selectedList().length);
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
                            console.log("选择了" + self.selectedList().length);
                        } catch (e) {
                            app.message(e);
                        }
                    }


                }
                //完结事件(完结处理)
                self.finalEvent = function () {
                    try {
                        app.message("确认要完结这些数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                for (var d in self.selectedList()) {
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.PaymentType())) {
                                        self.selectedList()[d].PaymentType(self.Reimbursement.PaymentType());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.VoucherNo())) {
                                        self.selectedList()[d].VoucherNo(self.Reimbursement.VoucherNo());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.PayDate())) {
                                        self.selectedList()[d].PayDate(self.Reimbursement.PayDate());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.BankName())) {
                                        self.selectedList()[d].BankCode(self.Reimbursement.BankCode());
                                        self.selectedList()[d].BankName(self.Reimbursement.BankName());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.BankAccount())) {
                                        self.selectedList()[d].BankAccount(self.Reimbursement.BankAccount());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.CommiessionCurrency())) {
                                        self.selectedList()[d].CommiessionCurrency(self.Reimbursement.CommiessionCurrency());
                                    }
                                    if (!Common.Utilities.isEmpty(self.Reimbursement.Commiession())) {
                                        self.selectedList()[d].Commiession(self.Reimbursement.Commiession());
                                    }
                                    self.selectedList()[d].Canceled("No");
                                    self.selectedList()[d].Closed("Yes");
                                    self.selectedList()[d].DocStatus("Close");
                                    self.selectedList()[d].UpdatorId(app.user.userId());
                                    self.selectedList()[d].UpdateDate(new Date().format("yyyy-MM-dd"));
                                    self.selectedList()[d].FinalState("Finish");
                                    self.selectedList()[d].UIStatus("Modify");
                                }
                                self.DoSave();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //执行保存
                self.DoSave = function () {
                    console.log(self.selectedList());
                    Common.Utilities.ajax("api/Reimbursement/batchFinalSave", ko.toJSON(self.selectedList()),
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
                                    options.Models.splice(0, 0, new myModel.Reimbursement(response.data));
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
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.Reimbursement.BankCode(null);
                                self.Reimbursement.BankName(null);
                                self.Reimbursement.BankAccount(null);
                                self.Reimbursement.CommiessionCurrency(null);
                                self.Reimbursement.VoucherNo(null);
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

                }

            }


        };
        return batchFinalViewModel;
    });
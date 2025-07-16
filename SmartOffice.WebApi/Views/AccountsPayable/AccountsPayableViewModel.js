require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AccountsPayableModel: "Views/Models/AccountsPayableModel",
        WriteOffForAccountsPayableModel: "Views/Models/WriteOffForAccountsPayableModel",
        JournalEntryViewModel: "Views/JournalEntry/JournalEntryViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel"
    },
});
define(['Enumerator', 'AccountsPayableModel', 'WriteOffForAccountsPayableModel','FI_JournalEntry_ViewViewModel'],
    function (Enumerator, AccountsPayableModel, WriteOffForAccountsPayableModel, FI_JournalEntry_ViewViewModel) {
        var AccountsPayableViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "AccountsPayableInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AccountsPayableModel();

            //业务冲销明细Model
            var myDetailModel = new WriteOffForAccountsPayableModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //应付款单
            self.AccountsPayable = new myModel.AccountsPayable({});

            //列表
            self.WriteOffForAccountsPayableGridView = new MagicBox.GridView();

            //付款明细
            self.WriteOffForAccountsPayableList = ko.observableArray();

            self.sum = {
                //付款金额
                amount: ko.observable(0)
            };

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.WriteOffForAccountsPayableGridView.initializer({
                        objectName: "WriteOffForAccountsPayableGridView",
                        tableId: self.modelId + "-gridview",
                        model: myDetailModel.WriteOffForAccountsPayable,
                        models: self.WriteOffForAccountsPayableList,
                        isNavigator: false
                    });

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {

                                    CreateNewObject(myModel.AccountsPayable, "", self.AccountsPayable);

                                    flagData(true);
                                }
                                break;
                            default://  case  "Search"://根据单据号加载
                                {
                                    dataloading();
                                }
                                break;

                        }

                    }

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WriteOffForAccountsPayableGridView.loading();
                        if (flagData() === true && State === false) {
                            if (self.AccountsPayable.UIStatus() !== "New"//进入审核并且示被拒绝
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


                    //还款金额
                    ko.computed(function () {
                        self.sum.amount(0);
                        //总冲销金额
                        ko.utils.arrayForEach(self.WriteOffForAccountsPayableList(), function (item, index) {
                            self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).toFixed(2));
                        });

                    });

                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            var dataloading = function (value) {
                var docEntry = value ? value : options.baseObject.DocEntry();
                var criteria = {
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/AccountsPayable/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.AccountsPayable, response.data[0], self.AccountsPayable);

                        //加载借款冲销明细
                        self.WriteOffForAccountsPayableGridView.dataLoading({
                            url: "api/WriteOffForAccountsPayable/GetRecords",
                            model: myDetailModel.WriteOffForAccountsPayable,
                            models: self.WriteOffForAccountsPayableList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "AccountsPayableEntry", Operation: "EQUAL", ConditionValue: self.AccountsPayable.DocEntry(), Relationship: "AND" },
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
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.AccountsPayableClose(args);
                        }
                    });
                }
                else {
                    app.AccountsPayableClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("AccountsPayable"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Canceled("No");
                bindUIModel.DocStatus("Open");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

                bindUIModel.InvOrganizationCode(app.user.organization());
                bindUIModel.InvOrganizationName(app.user.organizationname());
            };

            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    console.log(value);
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
                        case "付款单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Payment",
                                BusinessObjectType: requirejs("PaymentViewModel"),
                                html: "Views/Payment/Payment.html",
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

            ////打开详情
            //self.openCashDetail = function (value) {
            //    try {
            //        //ToDo
            //        app.loading(true);
            //        console.log(value);
            //        var args = args = {
            //            app: app,
            //            Method: "Search",
            //            BusinessObjectName: "Cash",
            //            BusinessObjectType: requirejs("CashViewModel"),
            //            html: "Views/Cash/Cash.html",
            //            baseObject: value
            //        };
            //        Common.Utilities.show(args);
            //    } catch (e) {
            //        app.message(e);
            //    }
            //};

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.AccountsPayable.Canceled("Yes");
                                self.AccountsPayable.UIStatus("Modify");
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
                        if (Common.Utilities.isEmpty(self.AccountsPayable.Amount())) {
                            app.message("请输入金额");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AccountsPayable.CostTypeName())) {
                            app.message("请选择费用类型");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.AccountsPayable.InvOrganizationName())) {
                            app.message("请选择所属部门");
                            return false;
                        }
                        if (self.AccountsPayable.UIStatus() === "New") {
                            self.AccountsPayable.OpenAmount(self.AccountsPayable.Amount());
                        }
                        Common.Utilities.ajax("api/AccountsPayable/Save", ko.toJSON(self.AccountsPayable),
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
                                        options.Models.splice(0, 0, new myModel.AccountsPayable(response.data));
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
                };

                //添加事件
                self.newEvent = function () {
                    try {

                        CreateNewObject(myModel.AccountsPayable, "", self.AccountsPayable);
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
                            objectType: self.AccountsPayable.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.AccountsPayable.DocEntry(),
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };

            }

            //漏斗选择器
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
                            var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetRecords", criteria);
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
                                        self.AccountsPayable.InvOrganizationCode(line.code());
                                        self.AccountsPayable.InvOrganizationName(line.name());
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
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CostTypeCode(null);
                                        obj.CostTypeName(null);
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
                                } else {
                                    self.selectCostTypeNameEvent(obj, conditions);
                                }
                            } else {
                                obj.CostTypeCode(null);
                                obj.CostTypeName(null);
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
                if (self.AccountsPayable.IsJE() === 'Yes') {
                    var args = {
                        modelForm: true,
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "FI_JournalEntry_View",
                        BusinessObjectType: FI_JournalEntry_ViewViewModel,
                        html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                        Models: null,
                        baseOrder: self.AccountsPayable,
                        baseTemplate: null,
                        callback: function (value) {
                            dataloading(value);
                        }
                    };
                    Common.Utilities.show(args);
                    return;
                }

                var conds = [
                    { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AccountsPayable', Relationship: "AND" },
                    { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.AccountsPayable.InvCompanyId(), Relationship: "AND" },//记账公司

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
                            baseOrder: self.AccountsPayable,
                            baseTemplate: selectedData,
                            callback: function (value) {
                                dataloading(value);
                            }
                        };
                        Common.Utilities.show(args);
                    },
                    noSelectedValueCallBack: function () {
                        
                    }
                };
                Common.ChooseFormList.show(app, args);
            }

        };

        return AccountsPayableViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvanceReceiveModel: "Views/Models/AdvanceReceiveModel",
        WriteOffForAdvanceReceiveModel: "Views/Models/WriteOffForAdvanceReceiveModel",
        JournalEntryViewViewModel: "Views/JournalEntry/JournalEntryViewViewModel",
        FI_JournalEntry_ViewViewModel: "Views/FI_JournalEntry/FI_JournalEntry_ViewViewModel"
    },
});
define(['Enumerator', 'AdvanceReceiveModel', 'WriteOffForAdvanceReceiveModel', 'JournalEntryViewViewModel', 'FI_JournalEntry_ViewViewModel'],
    function (Enumerator, AdvanceReceiveModel, WriteOffForAdvanceReceiveModel, JournalEntryViewViewModel, FI_JournalEntry_ViewViewModel) {
        var AdvanceReceiveViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "AdvanceReceiveInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AdvanceReceiveModel();

            //业务冲销明细Model
            var myDetailModel = new WriteOffForAdvanceReceiveModel();
            //列表
            self.WriteOffForAdvanceReceiveGridView = new MagicBox.GridView();
            //冲销明细
            self.WriteOffForAdvanceReceiveList = ko.observableArray();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //分摊费用的权限控制
            self.isDividing = ko.observable(true);

            //收款核销
            self.AdvanceReceive = new myModel.AdvanceReceive({});

            //合计计算
            self.sum = {
                amountTotal: ko.observable(0),
                //金额
                amount: ko.observable(0),
            }

           
            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    {
                        //gridView 初始化
                        self.WriteOffForAdvanceReceiveGridView.initializer({
                            objectName: "WriteOffForAdvanceReceiveGridView",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myDetailModel.WriteOffForAdvanceReceive,
                            models: self.WriteOffForAdvanceReceiveList,
                        });

                    }
                    /*-------------------------------------------------------------*/

                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.AdvanceReceive, "", self.AdvanceReceive);

                                    flagData(true);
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
                    self.AdvanceReceive.VatRate.subscribe(function (newValue) {
                        Computing();
                    });
                    self.AdvanceReceive.Amount.subscribe(function (newValue) {
                        Computing();
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State1 = self.WriteOffForAdvanceReceiveGridView.loading();
                        if (flagData() === true && State1 === false) {
                            if (self.AdvanceReceive.Canceled() === "Yes"//单据已取消
                                || self.AdvanceReceive.DocStatus() === "Close"//单据已关闭
                            ) {
                                self.OrderDisable(true);
                            } else {
                                self.OrderDisable(false);

                            }

                            if (app.user.userType() === "UserManager" || app.user.userType() === "Manager"
                                || (self.AdvanceReceive.CreatorId() !== undefined && self.AdvanceReceive.CreatorId().toString() === app.user.userId())) {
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

                            self.sum.amount(0);//总冲销金额
                            ko.utils.arrayForEach(self.WriteOffForAdvanceReceiveList(), function (item, index) {
                                self.sum.amount((Common.Convert.ToDouble(self.sum.amount()) + Common.Convert.ToDouble(item.Amount())).Digits2());
                            });

                            //记录状态
                            var uiStatus = self.AdvanceReceive.UIStatus();
                            var status = self.AdvanceReceive.Status();

                            //回写状态
                            self.AdvanceReceive.UIStatus(uiStatus);
                            self.AdvanceReceive.Status(status);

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
                Common.Utilities.ajax("api/AdvanceReceive/GetAdvanceReceiveList", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.AdvanceReceive, response.data[0], self.AdvanceReceive);
                        //表格加载数据
                        self.WriteOffForAdvanceReceiveGridView.dataLoading({
                            url: "api/WriteOffForAdvanceReceive/GetRecords",
                            model: myDetailModel.WriteOffForAdvanceReceive,
                            models: self.WriteOffForAdvanceReceiveList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "AdvanceReceiveEntry", Operation: "EQUAL", ConditionValue: self.AdvanceReceive.DocEntry(), Relationship: "AND" },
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

            //计算税额
            var Computing = function () {
                var State1 = self.WriteOffForAdvanceReceiveGridView.loading();
                if (flagData() === true && State1 === false) {
                    var vatRate = Number(self.AdvanceReceive.VatRate()).Digits2();
                    var AmountBefVat = Number(self.AdvanceReceive.Amount() / (1 + vatRate )).Digits2();
                    self.AdvanceReceive.AmountVat(Number(self.AdvanceReceive.Amount() - AmountBefVat).Digits2());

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
                            app.AdvanceReceiveClose(args);
                        }
                    });
                }
                else {
                    app.AdvanceReceiveClose(args);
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
                        case "收款单":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "Collection",
                                BusinessObjectType: requirejs("CollectionViewModel"),
                                html: "Views/Collection/Collection.html",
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
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("AdvanceReceive"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DocDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.PayDate((new Date()).format("yyyy-MM-dd"));

                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());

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
                        CreateNewObject(myModel.AdvanceReceive, "", self.AdvanceReceive);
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
                                self.AdvanceReceive.Canceled("Yes");
                                self.AdvanceReceive.FinalState("Finish");
                                self.AdvanceReceive.UpdatorId(app.user.userId());
                                self.AdvanceReceive.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.AdvanceReceive.UIStatus("Modify");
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
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.VoucherNo()) && self.AdvanceReceive.Amount() > 0 && self.AdvanceReceive.AdvanceReceiveType() !== 'NoNeedPay') {
                                    app.message("凭证号不能为空！");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.PayDate())) {
                                    self.AdvanceReceive.PayDate((new Date()).format("yyyy-MM-dd"));
                                }
                                if (self.AdvanceReceive.Amount() > 0 && self.AdvanceReceive.AdvanceReceiveType() !== 'NoNeedPay') {
                                    if (Common.Utilities.isEmpty(self.AdvanceReceive.BankName())) {
                                        app.message("请选择受理银行！");
                                        return false;
                                    }
                                }
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.PayType())) {
                                    app.message("请选择支付方式");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.CostTypeCode())) {
                                    app.message("请选择费用类型");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.InvCompanyId())) {
                                    app.message("请选择所属分公司");
                                    return false;
                                }
                                if (Common.Utilities.isEmpty(self.AdvanceReceive.InvOrganizationCode())) {
                                    app.message("请选择所属部门");
                                    return false;
                                }
                                app.loading(true);
                                self.AdvanceReceive.Canceled("No");
                                self.AdvanceReceive.Closed("Yes");
                                self.AdvanceReceive.DocStatus("Close");
                                self.AdvanceReceive.UpdatorId(app.user.userId());
                                self.AdvanceReceive.UpdateDate(new Date().format("yyyy-MM-dd"));
                                self.AdvanceReceive.FinalState("Finish");
                                if (self.AdvanceReceive.UIStatus() !== 'New') {
                                    self.AdvanceReceive.UIStatus("Modify");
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
                            if (Common.Utilities.isEmpty(self.AdvanceReceive.PayType())) {
                                app.message("请选择支付方式");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.AdvanceReceive.CostTypeCode())) {
                                app.message("请选择费用类型");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.AdvanceReceive.InvCompanyId())) {
                                app.message("请选择所属分公司");
                                return false;
                            }
                            if (Common.Utilities.isEmpty(self.AdvanceReceive.InvOrganizationCode())) {
                                app.message("请选择所属部门");
                                return false;
                            }
                        }
                        self.DoSave();
                    } catch (e) {
                        app.message(e);
                    }
                };

                //财务记账
                self.jouranlAccountEvent = function () {
                    try {
                        if (self.AdvanceReceive.IsJE() === 'Yes') {
                            var args = {
                                modelForm: true,
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "FI_JournalEntry_View",
                                BusinessObjectType: FI_JournalEntry_ViewViewModel,
                                html: "Views/FI_JournalEntry/FI_JournalEntry_View.html",
                                Models: null,
                                baseOrder: self.AdvanceReceive,
                                baseTemplate: null,
                                callback: function (value) {
                                    dataloading(value);
                                }
                            };
                            Common.Utilities.show(args);
                            return;
                        }
                        var conds = [
                            { FieldName: "BaseType", Operation: "EQUAL", ConditionValue: 'AdvanceReceive', Relationship: "AND" },
                            { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.AdvanceReceive.InvCompanyId(), Relationship: "AND" },//记账公司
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
                                    baseOrder: self.AdvanceReceive,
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

                //执行保存
                self.DoSave = function () {

                    //收款金额-税费
                    self.AdvanceReceive.OpenAmount(self.AdvanceReceive.Amount() - self.AdvanceReceive.AmountVat());
                    console.log(self.AdvanceReceive.OpenAmount());

                    Common.Utilities.ajax("api/AdvanceReceive/Save", ko.toJSON(self.AdvanceReceive),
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
                                    options.Models.splice(0, 0, new myModel.AdvanceReceive(response.data));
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
                            self.AdvanceReceive.EmployeePersonId("");
                            self.AdvanceReceive.EmployeePersonName("");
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
                            objectType: self.AdvanceReceive.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.AdvanceReceive.DocEntry(),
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
                        self.Payment = new myModel.AdvanceReceive({});
                        self.Payment.DocEntry(self.AdvanceReceive.BaseEntry());
                        switch (self.AdvanceReceive.BaseType()) {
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

                //银行水单上传文件
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        self.AdvanceReceive.Attachments(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

                self.OtherCash = ko.observable(false);
                self.AdvanceReceiveTypeChangeEvent = function (value) {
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
                          //  if (obj.CustType() === 'BranchOffice') {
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
                          //  }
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

                            if (Common.Utilities.isEmpty(self.AdvanceReceive.AdvanceReceiveType())) {
                                app.message("请选择付款的方式");
                                return;
                            }

                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.AdvanceReceive.InvCompanyId(), Relationship: "AND" },//记账公司
                            ];

                            if (self.AdvanceReceive.AdvanceReceiveType() === "Company") {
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
                                    self.AdvanceReceive.BankCode(selectedData.Code);
                                    self.AdvanceReceive.BankName(selectedData.BankName);
                                    self.AdvanceReceive.BankAccount(selectedData.Account);
                                    self.AdvanceReceive.CommiessionCurrency(selectedData.Currency);
                                    self.AdvanceReceive.VoucherNo(selectedData.VoucherRoleI);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.AdvanceReceive.BankCode(null);
                                        self.AdvanceReceive.BankName(null);
                                        self.AdvanceReceive.BankAccount(null);
                                        self.AdvanceReceive.CommiessionCurrency(null);
                                        self.AdvanceReceive.VoucherNo(null);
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

                            if (Common.Utilities.isEmpty(self.AdvanceReceive.AdvanceReceiveType())) {
                                self.AdvanceReceive.BankName(null);
                                app.message("请选择付款的方式");
                                return;
                            }

                            if (Common.Utilities.isEmpty(value)) {
                                self.AdvanceReceive.BankCode(null);
                                self.AdvanceReceive.BankName(null);
                                self.AdvanceReceive.BankAccount(null);
                                self.AdvanceReceive.CommiessionCurrency(null);
                                self.AdvanceReceive.VoucherNo(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "InvCompanyId", Operation: "EQUAL", ConditionValue: self.AdvanceReceive.InvCompanyId(), Relationship: "AND" },//记账公司
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value, Relationship: "AND" },
                            ];
                            //判断是否是备用金借款
                            if (self.AdvanceReceive.IsPettyCash() === "Yes") {
                                conditions.push({ FieldName: "IsPettyCash", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                            } else {
                                //判断借款费用是否从备用金账户出
                                if (self.AdvanceReceive.AdvanceReceiveType() === "Company") {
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
                                    self.AdvanceReceive.BankCode(response.data[0].Code);
                                    self.AdvanceReceive.BankName(response.data[0].BankName);
                                    self.AdvanceReceive.BankAccount(response.data[0].Account);
                                    self.AdvanceReceive.CommiessionCurrency(response.data[0].Currency);
                                    self.AdvanceReceive.VoucherNo(response.data[0].VoucherRoleO);
                                } else {
                                    self.selectedBankNameEvent(conditions);
                                }
                            } else {
                                self.AdvanceReceive.BankCode(null);
                                self.AdvanceReceive.BankName(null);
                                self.AdvanceReceive.BankAccount(null);
                                self.AdvanceReceive.CommiessionCurrency(null);
                                self.AdvanceReceive.VoucherNo(null);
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
                            if (self.AdvanceReceive.ReimbursementType() === 'Person') {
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
        return AdvanceReceiveViewModel;
    });
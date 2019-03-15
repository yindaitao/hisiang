require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementModel: "Views/Models/ReimbursementModel",
        //ReimbursementViewModel: "Views/Reimbursement/ReimbursementViewModel",
        ReimbursementViewModel: "Views/Reimbursement/ReimbursementViewModel",
    },
});
define(['Enumerator', 'ReimbursementModel', 'ReimbursementViewModel'],
    function (Enumerator, ReimbursementModel, ReimbursementViewModel) {
        var ReimbursementListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ReimbursementListInfo";

            //模块Id
            self.modelId = options.modelId;

            //通用查询条件
            self.Conditions = [
                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }              
            ];
            //Model
            var myReimbursementModel = new ReimbursementModel();

            //列表
            self.ReimbursementListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ReimbursementList = ko.observableArray();

            //定义我需要查询的
            self.ReimbursementLists = {
                //selectedDocEntry: ko.observable(),
                selectedBPCode: ko.observable(),
                BeginCreateDate: ko.observable(),
                EndCreateDate: ko.observable(),
            }

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ReimbursementListGridView.initializer({
                        objectName: "ReimbursementListGridView",
                        tableId: self.modelId + "-gridview",
                    });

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
                        url: "api/Reimbursement/GetReimbursements",
                        model: myReimbursementModel.Reimbursement,
                        models: self.ReimbursementList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ReimbursementListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Reimbursement",
                        BusinessObjectType: ReimbursementViewModel,
                        html: "Views/Reimbursement/Reimbursement.html",
                        Models: self.ReimbursementList,
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    var sy = self.ReimbursementListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.ReimbursementListGridView.selectedRow.DocEntry();
                    //根据选中行的 DocEntry 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry },
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    };

                    Common.Utilities.ajax("/api/Reimbursement/GetReimbursements", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var Reimbursement = response.data[0];

                            Reimbursement.Closed = "Yes";
                            Reimbursement.Canceled = "Yes"

                            Common.Utilities.ajax("/api/Reimbursement/Save", ko.toJSON(Reimbursement), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.ReimbursementListGridView.dataLoading({
                                        url: "api/Reimbursement/GetReimbursements",
                                        model: myReimbursementModel.Reimbursement,
                                        models: self.ReimbursementList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: self.Conditions,
                                            Sorts: [
                                                { FieldName: "DocEntry", type: "Descending" }
                                            ]
                                        },
                                    });
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //保存事件
            self.saveEvent = function () { }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Reimbursement",
                        BusinessObjectType: ReimbursementViewModel,
                        html: "Views/Reimbursement/Reimbursement.html",
                        Method: "New",//New And Search
                        Models: self.ReimbursementList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }
            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    //var fieldName = columnName.Code;
                    console.log(1)
                    var Conditions = self.Conditions;
                    var selectedBPCode = self.ReimbursementLists.selectedBPCode();
                    var BeginCreateDate = self.ReimbursementLists.BeginCreateDate();
                    var EndCreateDate = self.ReimbursementLists.EndCreateDate();

                    if (Common.Utilities.isEmpty(selectedBPCode) === false) {
                        var thisCond = {
                            FieldName: "BPCode", Operation: "CONTAIN", ConditionValue: selectedBPCode
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisCond);
                    }

                    if (Common.Utilities.isEmpty(BeginCreateDate) === false) {
                        var thisConds = {
                            FieldName: "CreateDate", Operation: "GRATER_THAN", ConditionValue: BeginCreateDate + " 00:00:00"
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisConds);
                    }
                    if (Common.Utilities.isEmpty(EndCreateDate) === false) {
                        var thisConds = {
                            FieldName: "CreateDate", Operation: "LESS_THAN", ConditionValue: EndCreateDate + " 23:59:59"
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisConds);
                    }

                    //gridView 加载数据
                    self.ReimbursementListGridView.dataLoading({
                        url: "api/Reimbursement/GetReimbursements",
                        model: myReimbursementModel.Reimbursement,
                        models: self.ReimbursementList,
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ReimbursementListGridView.dataLoading({
                        url: "api/Reimbursement/GetReimbursements",
                        model: myReimbursementModel.Reimbursement,
                        models: self.ReimbursementList,
                        data: {
                            
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }   
            //根据指定的对象类型和对象内容，打开指定的单据
            var openDocument = function (app, BusinessOrderType, baseObject) {
                var registerModelId = app.newGuid(BusinessOrderType);
                //注册业务模块
                app.register({
                    modelId: registerModelId,
                    modelType: BusinessOrderType,//name
                    htmlURL: "Views/" + BusinessOrderType + BusinessOrderType + ".html",
                    factory: require(BusinessOrderType),
                    initialize: function (mySelf) {
                        mySelf.initialize();
                    },
                });
                var args = {
                    modelId: registerModelId,
                    Method: "Search",//New And Search
                    BaseObject: baseObject,
                }
                app["navigateTo" + BusinessOrderType](args);
            }

            //双击行显示对应的来源单据
            self.sourceOrderdblClick = function (data, event) {
                self.openOrder(data);

            }

            //双击行显示对应的资金主数据
            self.statementdblClick = function (data, event) {
                self.openOrder(data)
            }

            self.openOrder = function (line) {
                var BusinessOrderType = line.BaseType();
                var args = { DocEntry: line.BaseEntry };
                if (BusinessOrderType === "Reimbursement") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ReimbursementList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            ////////////客户//////////////////////////////////////////////////////////
            {
                //获取客户
                self.selectedBPCodeEvent = function (conditions) {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "IsCustomer", Operation: "EQUAL", ConditionValue: "Y" }
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/Customer/GetCustomers",
                            isSingle: true,
                            title: "请选择客户",
                            searchField: "名称",
                            primaryKey: "BPCode",
                            init: {
                                fields: [
                                    { name: "CustomerId", description: "编码", width: 80 },
                                    { name: "CustomerName", description: "名称", width: 250 },
                                ]
                            },
                            model: function (Customer) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.CustomerId = ko.observable(Customer.CustomerId);
                                myself.CustomerName = ko.observable(Customer.CustomerName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                self.ReimbursementLists.selectedBPCode(selectedData.CustomerId);
                                //self.PreReceiptPaymentRequest.BPName(selectedData.CustomerName);
                            },
                            noSelectedValueCallBack: function () {
                                if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                    self.ReimbursementLists.selectedBPCode(null);
                                    //self.PreReceiptPaymentRequest.BPName(null);
                                }
                            }
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //客户值发生改变时触发
                self.changeBPCodeEvent = function (value) {
                    try {
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "CustomerId", Operation: "CONTAIN", ConditionValue: value },
                        ];
                        //获取客户
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Customer/GetCustomers", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                self.ReimbursementLists.selectedBPCode(response.data[0].CustomerId);
                                //self.PreReceiptPaymentRequest.BPName(response.data[0].CustomerName);
                            } else {
                                self.selectedBPCodeEvent(conditions)
                            }
                        } else {
                            self.ReimbursementLists.selectedBPCode(null);
                            //self.PreReceiptPaymentRequest.BPName(null);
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
        return ReimbursementListViewModel;
    });
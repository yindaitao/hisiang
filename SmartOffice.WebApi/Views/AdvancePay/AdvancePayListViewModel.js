require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvancePayModel: "Views/Models/AdvancePayModel",
        AdvancePayViewModel: "Views/AdvancePay/AdvancePayViewModel"
    },
});
define(['Enumerator', 'AdvancePayModel', 'AdvancePayViewModel'],
    function (Enumerator, AdvancePayModel, AdvancePayViewModel) {
        var AdvancePayListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AdvancePayListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAdvancePayModel = new AdvancePayModel();

            //列表
            self.AdvancePayListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AdvancePayList = ko.observableArray();

            //计算审批状态-需要审批中状态
            //self.AdvancePay.ApproveStatus = ko.observable();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.AdvancePayListGridView.initializer({
                        objectName: "AdvancePayListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AdvancePayListGridView.loading();

                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.AdvancePayListGridView.dataLoading({
                        url: "api/AdvancePay/GetAdvancePays",
                        model: myAdvancePayModel.AdvancePay,
                        models: self.AdvancePayList,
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
                app.AdvancePayListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "AdvancePay",
                        BusinessObjectType: AdvancePayViewModel,
                        html: "Views/AdvancePay/AdvancePay.html",
                        Models: self.AdvancePayList,
                        baseObject: value,
                        callback: function () {
                            self.AdvancePayListGridView.refresh();
                        }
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
                    var sy = self.AdvancePayListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.AdvancePayListGridView.selectedRow.DocEntry();
                    //根据选中行的 DocEntry 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    };

                    Common.Utilities.ajax("/api/AdvancePay/GetAdvancePays", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var AdvancePay = response.data[0];

                            AdvancePay.Closed = "Yes";
                            AdvancePay.Canceled = "Yes";

                            Common.Utilities.ajax("/api/AdvancePay/Delete", ko.toJSON(AdvancePay), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.AdvancePayListGridView.dataLoading({
                                        url: "api/AdvancePay/GetAdvancePays",
                                        model: myAdvancePayModel.AdvancePay,
                                        models: self.AdvancePayList,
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
                    var args = {
                        app: app,
                        BusinessObjectName: "AdvancePay",
                        BusinessObjectType: AdvancePayViewModel,
                        html: "Views/AdvancePay/AdvancePay.html",
                        Method: "New",//New And Search
                        Models: self.AdvancePayList,
                        baseObject: null,
                        callback: function () {
                            self.AdvancePayListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        if (columnName.Code === 'ApproveStatus') {
                            if (fieldValue === 'D') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                            }
                            else if (fieldValue === 'S') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                conds.push({ FieldName: '_IsApproving', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            else if (fieldValue === 'P') {
                                conds.push({ FieldName: 'Approve', Operation: "EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "EQUAL", ConditionValue: 'W', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'DocStatus', Operation: "EQUAL", ConditionValue: 'O', Relationship: "AND" });
                                conds.push({ FieldName: '_IsApproving', Operation: "NOT_EQUAL", ConditionValue: 'Y', Relationship: "AND" });
                            }
                            else {
                                conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });
                            }
                        } else {
                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });
                        }
                        //conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.AdvancePayListGridView.dataLoading({
                        url: "api/AdvancePay/GetAdvancePays",
                        model: myAdvancePayModel.AdvancePay,
                        models: self.AdvancePayList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.AdvancePayListGridView.dataLoading({
                        url: "api/AdvancePay/GetAdvancePays",
                        model: myAdvancePayModel.AdvancePay,
                        models: self.AdvancePayList,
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
                if (BusinessOrderType === "AdvancePay") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.AdvancePayList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //全选及打印事件
            {
                self.AllSelectedCheckbox = ko.observable("No");
                self.selectedList = ko.observableArray();
                self.enablePrint = ko.observable(false);
                ko.computed(function () {
                    if (self.selectedList().length > 0) {
                        self.enablePrint(true);
                    } else {
                        self.enablePrint(false);
                    }
                });
                //全选操作
                self.allSelectedEvent = function (obj, element, context) {
                    try {
                        if (self.AllSelectedCheckbox() === "Yes") {
                            for (var i in self.AdvancePayList()) {
                                var line = self.AdvancePayList()[i];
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

                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var orderList = "";
                        for (var i in self.selectedList()) {
                            var obj = self.selectedList()[i];
                            if (obj.IsInspectAgain() === "Yes") {
                                orderList += obj.DocEntry() + ",";
                            }
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.AdvancePayList()[0].ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': orderList,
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


        }
        return AdvancePayListViewModel;
    });
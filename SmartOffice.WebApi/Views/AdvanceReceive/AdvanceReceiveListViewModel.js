require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AdvanceReceiveModel: "Views/Models/AdvanceReceiveModel",
        AdvanceReceiveViewModel: "Views/AdvanceReceive/AdvanceReceiveViewModel",
    },
});
define(['Enumerator', 'AdvanceReceiveModel', 'AdvanceReceiveViewModel'],
    function (Enumerator, AdvanceReceiveModel, AdvanceReceiveViewModel) {
        var AdvanceReceiveListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AdvanceReceiveListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAdvanceReceiveModel = new AdvanceReceiveModel();

            //列表
            self.AdvanceReceiveListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AdvanceReceiveList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.AdvanceReceiveListGridView.initializer({
                        objectName: "AdvanceReceiveListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AdvanceReceiveListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.AdvanceReceiveListGridView.dataLoading({
                        url: "api/AdvanceReceive/GetAdvanceReceiveList",
                        model: myAdvanceReceiveModel.AdvanceReceive,
                        models: self.AdvanceReceiveList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocNum", type: "Descending" }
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
                app.AdvanceReceiveListClose(args);
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "AdvanceReceive",
                        BusinessObjectType: AdvanceReceiveViewModel,
                        html: "Views/AdvanceReceive/AdvanceReceive.html",
                        Models: self.AdvanceReceiveList,
                        baseObject: line,
                        callback: function () {
                            self.AdvanceReceiveListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "AdvanceReceive",
                        BusinessObjectType: AdvanceReceiveViewModel,
                        html: "Views/AdvanceReceive/AdvanceReceive.html",
                        Method: "New",//New And Search
                        Models: self.AdvanceReceiveList,
                        baseObject: null,
                        callback: function () {
                            self.AdvanceReceiveListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除事件
            self.deleteEvent = function () {
                try {
                    var sy = self.AdvanceReceiveListGridView.selectedRow;
                    if (sy.Approve() === "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.AdvanceReceiveListGridView.selectedRow.DocEntry();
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

                    Common.Utilities.ajax("/api/AdvanceReceive/GetAdvanceReceiveList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            var AdvanceReceive = response.data[0];
                            AdvanceReceive.Closed("Yes");
                            AdvanceReceive.DocStatus("Closed");
                            AdvanceReceive.Canceled("Yes");

                            Common.Utilities.ajax("/api/AdvanceReceive/Save", ko.toJSON(AdvanceReceive), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.AdvanceReceiveListGridView.dataLoading({
                                        url: "api/AdvanceReceive/GetAdvanceReceiveList",
                                        model: myAdvanceReceiveModel.AdvanceReceive,
                                        models: self.AdvanceReceiveList,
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

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = []; self.Conditions = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.AdvanceReceiveListGridView.dataLoading({
                        url: "api/AdvanceReceive/GetAdvanceReceiveList",
                        model: myAdvanceReceiveModel.AdvanceReceive,
                        models: self.AdvanceReceiveList,
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //高级查询事件
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.AdvanceReceiveListGridView.dataLoading({
                        url: "api/AdvanceReceive/GetAdvanceReceiveList",
                        model: myAdvanceReceiveModel.AdvanceReceive,
                        models: self.AdvanceReceiveList,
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

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.AdvanceReceiveList());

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
                            for (var i in self.AdvanceReceiveList()) {
                                var line = self.AdvanceReceiveList()[i];
                                if (line.Choosed() !== "Yes") {
                                    line.Choosed("Yes");
                                    self.selectedList.push(line);
                                }
                            }
                        } else {
                            for (var j in self.selectedList()) {
                                var line1 = self.selectedList()[i];
                                line1.Choosed("No");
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
                            var AdvanceReceive = self.selectedList()[i];
                            if (AdvanceReceive.Canceled() === "No" && AdvanceReceive.Closed() === "Yes" && AdvanceReceive.DocStatus() === "Close") {
                                orderList += AdvanceReceive.DocEntry() + ",";
                            }
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.AdvanceReceiveList()[0].ObjectType(),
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
        return AdvanceReceiveListViewModel;
    });
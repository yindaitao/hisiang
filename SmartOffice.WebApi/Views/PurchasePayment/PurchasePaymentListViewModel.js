require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PurchasePaymentModel: "Views/Models/PurchasePaymentModel",
        PurchasePaymentViewModel: "Views/PurchasePayment/PurchasePaymentViewModel",
        batchFinal: "Views/PurchasePayment/batchFinal",
    },
});
define(['Enumerator', 'PurchasePaymentModel', 'PurchasePaymentViewModel', 'batchFinal'],
    function (Enumerator, PurchasePaymentModel, PurchasePaymentViewModel, batchFinal) {
        var PurchasePaymentListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "PurchasePaymentListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myPurchasePaymentModel = new PurchasePaymentModel();

            //列表
            self.PurchasePaymentListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.PurchasePaymentList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.PurchasePaymentListGridView.initializer({
                        objectName: "PurchasePaymentListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PurchasePaymentListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    var cons = [
                        { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                        { FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                        { FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" },
                    ];

                    self.Conditions = cons;

                    //gridView 加载数据
                    gridViewLoadData(cons);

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
                app.PurchasePaymentListClose(args);
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "PurchasePayment",
                        BusinessObjectType: PurchasePaymentViewModel,
                        html: "Views/PurchasePayment/PurchasePayment.html",
                        Models: self.PurchasePaymentList,
                        baseObject: line,
                        callback: function () {
                            self.PurchasePaymentListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //选择状态
            ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

            self.noFinalCheckbox = ko.observable("Yes");
            self.FinalCheckbox = ko.observable("No");

            //选择审批状态
            self.selectFinalEvent = function (arg1, arg2) {
                try {
                    var cons = [];
                    if (self.noFinalCheckbox() === "Yes" && self.FinalCheckbox() === "No") {
                        cons.push({ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                        cons.push({ FieldName: "Closed", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                        cons.push({ FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "O", Relationship: "AND" });
                    }
                    if (self.FinalCheckbox() === "Yes" && self.noFinalCheckbox() === "Yes") {
                        cons = [];
                    }
                    if (self.FinalCheckbox() === "Yes" && self.noFinalCheckbox() === "No") {
                        cons = [];
                        cons.push({ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" });
                        cons.push({ FieldName: "Closed", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                        cons.push({ FieldName: "DocStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
                    }
                    if (self.FinalCheckbox() === "No" && self.noFinalCheckbox() === "No") {
                        cons = [];
                    }
                    gridViewLoadData(cons);

                } catch (e) {
                    app.message(e);
                }
            }

            //删除事件
            self.deleteEvent = function () {
                try {
                    var sy = self.PurchasePaymentListGridView.selectedRow;
                    if (sy.Approve() === "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.PurchasePaymentListGridView.selectedRow.DocEntry();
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

                    Common.Utilities.ajax("/api/PurchasePayment/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            var PurchasePayment = response.data[0];
                            PurchasePayment.Closed("Yes");
                            PurchasePayment.DocStatus("Closed");
                            PurchasePayment.Canceled("Yes");

                            Common.Utilities.ajax("/api/PurchasePayment/Save", ko.toJSON(PurchasePayment), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.PurchasePaymentListGridView.dataLoading({
                                        url: "api/V_PurchasePayment/GetRecords",
                                        model: myPurchasePaymentModel.PurchasePayment,
                                        models: self.PurchasePaymentList,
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
                    self.PurchasePaymentListGridView.dataLoading({
                        url: "api/PurchasePayment/GetRecords",
                        model: myPurchasePaymentModel.PurchasePayment,
                        models: self.PurchasePaymentList,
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
                    console.log(cons);
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.PurchasePaymentListGridView.dataLoading({
                        url: "api/PurchasePayment/GetRecords",
                        model: myPurchasePaymentModel.PurchasePayment,
                        models: self.PurchasePaymentList,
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

            var gridViewLoadData = function (cons) {
                //记录下条件
                self.Conditions = cons;
                //gridView 加载数据
                self.PurchasePaymentListGridView.dataLoading({
                    url: "api/PurchasePayment/GetRecords",
                    model: myPurchasePaymentModel.PurchasePayment,
                    models: self.PurchasePaymentList,
                    data: {
                        LoadChildren: "NoLoad",
                        Conditions: cons,
                        Sorts: [
                            { FieldName: "DocEntry", type: "Descending" }
                        ]
                    },
                });
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.PurchasePaymentList());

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
                            for (var i in self.PurchasePaymentList()) {
                                var line = self.PurchasePaymentList()[i];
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
                            var PurchasePayment = self.selectedList()[i];
                            if (PurchasePayment.Canceled() === "No" && PurchasePayment.Closed() === "Yes" && PurchasePayment.DocStatus() === "Close") {
                                orderList += PurchasePayment.DocEntry() + ",";
                            }
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.PurchasePaymentList()[0].ObjectType(),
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
        return PurchasePaymentListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PaymentModel: "Views/Models/PaymentModel",
        CashViewModel: "Views/Cash/CashViewModel",
    },
});
define(['Enumerator', 'PaymentModel', 'CashViewModel'],
    function (Enumerator, PaymentModel, CashViewModel) {
        var PaymentListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "PaymentListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myPaymentModel = new PaymentModel();

            //列表
            self.PaymentListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.PaymentList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                { FieldName: "PaymentOrderType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.PaymentListGridView.initializer({
                        objectName: "PaymentListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PaymentListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.PaymentListGridView.dataLoading({
                        url: "api/Payment/GetPaymentList",
                        model: myPaymentModel.Payment,
                        models: self.PaymentList,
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
                app.CashListClose(args);
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Cash",
                        BusinessObjectType: CashViewModel,
                        html: "Views/Cash/Cash.html",
                        Method: "New",//New And Search
                        Models: self.PaymentList,
                        baseObject: null,
                        callback: function () {
                            self.PaymentListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Cash",
                        BusinessObjectType: CashViewModel,
                        html: "Views/Cash/Cash.html",
                        Models: self.PaymentList,
                        baseObject: line,
                        callback: function () {
                            self.PaymentListGridView.refresh();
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
                    var sy = self.PaymentListGridView.selectedRow;
                    if (sy.Approve() === "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.PaymentListGridView.selectedRow.DocEntry();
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

                    Common.Utilities.ajax("/api/Payment/GetPaymentList", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {
                            var Payment = response.data[0];
                            Payment.Closed("Yes");
                            Payment.DocStatus("Closed");
                            Payment.Canceled("Yes");

                            Common.Utilities.ajax("/api/Payment/Save", ko.toJSON(Payment), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.PaymentListGridView.dataLoading({
                                        url: "api/Payment/GetPaymentList",
                                        model: myPaymentModel.Payment,
                                        models: self.PaymentList,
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
                    conds.push({ FieldName: "PaymentOrderType", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" });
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
                    self.PaymentListGridView.dataLoading({
                        url: "api/Payment/GetPaymentList",
                        model: myPaymentModel.Payment,
                        models: self.PaymentList,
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
                    self.PaymentListGridView.dataLoading({
                        url: "api/Payment/GetPaymentList",
                        model: myPaymentModel.Payment,
                        models: self.PaymentList,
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
                    var data = ko.toJS(self.PaymentList());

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
                            for (var i in self.PaymentList()) {
                                var line = self.PaymentList()[i];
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
                            var Payment = self.selectedList()[i];
                            if (Payment.Canceled() === "No" && Payment.Closed() === "Yes" && Payment.DocStatus() === "Close") {
                                orderList += Payment.DocEntry() + ",";
                            }
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.PaymentList()[0].ObjectType(),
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
        return PaymentListViewModel;
    });
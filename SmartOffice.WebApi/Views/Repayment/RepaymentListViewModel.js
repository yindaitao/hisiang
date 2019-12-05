require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentModel: "Views/Models/RepaymentModel",
        RepaymentViewModel: "Views/Repayment/RepaymentViewModel"
    },
});
define(['Enumerator', 'RepaymentModel', 'RepaymentViewModel'],
    function (Enumerator, RepaymentModel, RepaymentViewModel) {
        var RepaymentListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "RepaymentListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myRepaymentModel = new RepaymentModel();

            //列表
            self.RepaymentListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.RepaymentList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.RepaymentListGridView.initializer({
                        objectName: "RepaymentListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.RepaymentListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.RepaymentListGridView.dataLoading({
                        url: "api/Repayment/GetRecords",
                        model: myRepaymentModel.Repayment,
                        models: self.RepaymentList,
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
                app.RepaymentListClose(args);
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    var method = line === null ? "New" : "Search";
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: method,
                        BusinessObjectName: "Repayment",
                        BusinessObjectType: RepaymentViewModel,
                        html: "Views/Repayment/Repayment.html",
                        Models: self.RepaymentList,
                        baseObject: line,
                        callback: function () {
                            self.RepaymentListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/
            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = []; self.Conditions = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        if (columnName.Code === 'ApproveStatus') {
                            if (fieldValue === 'D') {
                                conds.push({ FieldName: 'Approve', Operation: "CONTAIN", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "CONTAIN", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "CONTAIN", ConditionValue: 'W', Relationship: "AND" });
                            }
                            else if (fieldValue === 'S') {
                                conds.push({ FieldName: 'Approve', Operation: "CONTAIN", ConditionValue: 'Y', Relationship: "AND" });
                                conds.push({ FieldName: 'Canceled', Operation: "CONTAIN", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'FinalState', Operation: "CONTAIN", ConditionValue: 'W', Relationship: "AND" });
                                conds.push({ FieldName: 'Closed', Operation: "CONTAIN", ConditionValue: 'N', Relationship: "AND" });
                                conds.push({ FieldName: 'DocStatus', Operation: "CONTAIN", ConditionValue: 'O', Relationship: "AND" });
                            }
                            else {
                                conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                            }
                        } else {
                            conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                        }
                        //conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.RepaymentListGridView.dataLoading({
                        url: "api/Repayment/GetRecords",
                        model: myRepaymentModel.Repayment,
                        models: self.RepaymentList,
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
                    self.RepaymentListGridView.dataLoading({
                        url: "api/Repayment/GetRecords",
                        model: myRepaymentModel.Repayment,
                        models: self.RepaymentList,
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
                    var data = ko.toJS(self.RepaymentList());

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
                            for (var i in self.RepaymentList()) {
                                var line = self.RepaymentList()[i];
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
                            var repayment = self.selectedList()[i];
                            if (repayment.Canceled() === "No" && repayment.Closed() === "Yes" && repayment.DocStatus() === "Close") {
                                orderList += repayment.DocEntry() + ",";
                            }
                        }
                        orderList = orderList.substring(0, orderList.length - 1);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.RepaymentList()[0].ObjectType(),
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
        return RepaymentListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RepaymentRequestModel: "Views/Models/RepaymentRequestModel",
        RepaymentRequestViewModel: "Views/RepaymentRequest/RepaymentRequestViewModel",
    },
});
define(['Enumerator', 'RepaymentRequestModel', 'RepaymentRequestViewModel'],
    function (Enumerator, RepaymentRequestModel, RepaymentRequestViewModel) {
        var RepaymentRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "RepaymentRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myRepaymentRequestModel = new RepaymentRequestModel();

            //列表
            self.RepaymentRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.RepaymentRequestList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.RepaymentRequestListGridView.initializer({
                        objectName: "RepaymentRequestListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.RepaymentRequestListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.RepaymentRequestListGridView.dataLoading({
                        url: "api/RepaymentRequest/GetRecords",
                        model: myRepaymentRequestModel.RepaymentRequest,
                        models: self.RepaymentRequestList,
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
                app.RepaymentRequestListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "RepaymentRequest",
                        BusinessObjectType: RepaymentRequestViewModel,
                        html: "Views/RepaymentRequest/RepaymentRequest.html",
                        Models: self.RepaymentRequestList,
                        baseObject: value,
                        callback: function () {
                            self.RepaymentRequestListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "RepaymentRequest",
                        BusinessObjectType: RepaymentRequestViewModel,
                        html: "Views/RepaymentRequest/RepaymentRequest.html",
                        Method: "New",//New And Search
                        Models: self.RepaymentRequestList,
                        baseObject: null,
                        callback: function () {
                            self.RepaymentRequestListGridView.refresh();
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
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.RepaymentRequestListGridView.dataLoading({
                        url: "api/RepaymentRequest/GetRepaymentRequest",
                        model: myRepaymentRequestModel.RepaymentRequest,
                        models: self.RepaymentRequestList,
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
                    self.RepaymentRequestListGridView.dataLoading({
                        url: "api/RepaymentRequest/GetRepaymentRequest",
                        model: myRepaymentRequestModel.RepaymentRequest,
                        models: self.RepaymentRequestList,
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
                    var data = ko.toJS(self.RepaymentRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return RepaymentRequestListViewModel;
    });
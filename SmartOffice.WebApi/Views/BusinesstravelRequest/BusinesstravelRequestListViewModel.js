require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinesstravelRequestModel: "Views/Models/BusinesstravelRequestModel",
        BusinesstravelRequestViewModel: "Views/BusinesstravelRequest/BusinesstravelRequestViewModel"
    },
});
define(['Enumerator', 'BusinesstravelRequestModel', 'BusinesstravelRequestViewModel'],
    function (Enumerator, BusinesstravelRequestModel, BusinesstravelRequestViewModel) {
        var BusinesstravelRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BusinesstravelRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBusinesstravelRequestModel = new BusinesstravelRequestModel();

            //列表
            self.BusinesstravelRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BusinesstravelRequestList = ko.observableArray();

            //计算审批状态-需要审批中状态
            //self.BusinesstravelRequest.ApproveStatus = ko.observable();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.BusinesstravelRequestListGridView.initializer({
                        objectName: "BusinesstravelRequestListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinesstravelRequestListGridView.loading();

                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.BusinesstravelRequestListGridView.dataLoading({
                        url: "api/BusinesstravelRequest/GetBusinesstravelRequests",
                        model: myBusinesstravelRequestModel.BusinesstravelRequest,
                        models: self.BusinesstravelRequestList,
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
                app.BusinesstravelRequestListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "BusinesstravelRequest",
                        BusinessObjectType: BusinesstravelRequestViewModel,
                        html: "Views/BusinesstravelRequest/BusinesstravelRequest.html",
                        Models: self.BusinesstravelRequestList,
                        baseObject: value,
                        callback: function () {
                            self.BusinesstravelRequestListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //作废重审
            self.approvalAgainEvent = function () {
                if (Common.Utilities.isEmpty(self.BusinesstravelRequestListGridView.selectedRowIndex)) {
                    toastr.warning("请选择一条数据"); return false;
                }
                if (self.BusinesstravelRequestList()[self.BusinesstravelRequestListGridView.selectedRowIndex].FinalState() !== 'Delete' || self.BusinesstravelRequestList()[self.BusinesstravelRequestListGridView.selectedRowIndex].Canceled() !== 'Yes') {
                    toastr.warning("请选择已被财务作废的数据"); return false;
                }

                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "SearchNew",
                        BusinessObjectName: "BusinesstravelRequest",
                        BusinessObjectType: BusinesstravelRequestViewModel,
                        html: "Views/BusinesstravelRequest/BusinesstravelRequest.html",
                        Models: self.BusinesstravelRequestList,
                        baseObject: self.BusinesstravelRequestList()[self.BusinesstravelRequestListGridView.selectedRowIndex],
                        callback: function () {
                            self.BusinesstravelRequestListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //删除事件
            self.deleteEvent = function () {
                try {
                    var sy = self.BusinesstravelRequestListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.BusinesstravelRequestListGridView.selectedRow.DocEntry();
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

                    Common.Utilities.ajax("/api/BusinesstravelRequest/GetBusinesstravelRequests", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var BusinesstravelRequest = response.data[0];

                            BusinesstravelRequest.Closed = "Yes";
                            BusinesstravelRequest.Canceled = "Yes";

                            Common.Utilities.ajax("/api/BusinesstravelRequest/Delete", ko.toJSON(BusinesstravelRequest), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.BusinesstravelRequestListGridView.dataLoading({
                                        url: "api/BusinesstravelRequest/GetBusinesstravelRequests",
                                        model: myBusinesstravelRequestModel.BusinesstravelRequest,
                                        models: self.BusinesstravelRequestList,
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
                        BusinessObjectName: "BusinesstravelRequest",
                        BusinessObjectType: BusinesstravelRequestViewModel,
                        html: "Views/BusinesstravelRequest/BusinesstravelRequest.html",
                        Method: "New",//New And Search
                        Models: self.BusinesstravelRequestList,
                        baseObject: null,
                        callback: function () {
                            self.BusinesstravelRequestListGridView.refresh();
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
                    self.BusinesstravelRequestListGridView.dataLoading({
                        url: "api/BusinesstravelRequest/GetBusinesstravelRequests",
                        model: myBusinesstravelRequestModel.BusinesstravelRequest,
                        models: self.BusinesstravelRequestList,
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
                    self.BusinesstravelRequestListGridView.dataLoading({
                        url: "api/BusinesstravelRequest/GetBusinesstravelRequests",
                        model: myBusinesstravelRequestModel.BusinesstravelRequest,
                        models: self.BusinesstravelRequestList,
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
                if (BusinessOrderType === "BusinesstravelRequest") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.BusinesstravelRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return BusinesstravelRequestListViewModel;
    });
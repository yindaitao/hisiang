require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessTravelRequestModel: "Views/Models/BusinessTravelRequestModel",
        BusinessTravelRequestViewModel: "Views/BusinessTravelRequest/BusinessTravelRequestViewModel"
    },
});
define(['Enumerator', 'BusinessTravelRequestModel', 'BusinessTravelRequestViewModel'],
    function (Enumerator, BusinessTravelRequestModel, BusinessTravelRequestViewModel) {
        var BusinessTravelRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BusinessTravelRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBusinessTravelRequestModel = new BusinessTravelRequestModel();

            //列表
            self.BusinessTravelRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BusinessTravelRequestList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.BusinessTravelRequestListGridView.initializer({
                        objectName: "BusinessTravelRequestListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessTravelRequestListGridView.loading();

                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.BusinessTravelRequestListGridView.dataLoading({
                        url: "api/BusinessTravelRequest/GetBusinessTravelRequests",
                        model: myBusinessTravelRequestModel.BusinessTravelRequest,
                        models: self.BusinessTravelRequestList,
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
                app.BusinessTravelRequestListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    var method = value === null ? "New" : "Search";
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "BusinessTravelRequest",
                        BusinessObjectType: BusinessTravelRequestViewModel,
                        html: "Views/BusinessTravelRequest/BusinessTravelRequest.html",
                        Models: self.BusinessTravelRequestList,
                        Method: method,//New And Search
                        baseObject: value,
                        callback: function () {
                            self.BusinessTravelRequestListGridView.refresh();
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
                    var args = {
                        app: app,
                        BusinessObjectName: "BusinessTravelRequest",
                        BusinessObjectType: BusinessTravelRequestViewModel,
                        html: "Views/BusinessTravelRequest/BusinessTravelRequest.html",
                        Method: "New",//New And Search
                        Models: self.BusinessTravelRequestList,
                        baseObject: null,
                        callback: function () {
                            self.BusinessTravelRequestListGridView.refresh();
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

                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });

                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.BusinessTravelRequestListGridView.dataLoading({
                        url: "api/BusinessTravelRequest/GetBusinessTravelRequests",
                        model: myBusinessTravelRequestModel.BusinessTravelRequest,
                        models: self.BusinessTravelRequestList,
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
                    self.BusinessTravelRequestListGridView.dataLoading({
                        url: "api/BusinessTravelRequest/GetBusinessTravelRequests",
                        model: myBusinessTravelRequestModel.BusinessTravelRequest,
                        models: self.BusinessTravelRequestList,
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
                    var data = ko.toJS(self.BusinessTravelRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return BusinessTravelRequestListViewModel;
    });
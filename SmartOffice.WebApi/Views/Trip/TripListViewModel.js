require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        TripModel: "Views/Models/TripModel",
        TripViewModel: "Views/Trip/TripViewModel"
    }
});
define(['Enumerator', 'TripModel', 'TripViewModel'],
    function (Enumerator, TripModel, TripViewModel) {
        var TripListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "TripListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myTripModel = new TripModel();

            //列表
            self.TripListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.TripList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.TripListGridView.initializer({
                        objectName: "TripListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.TripListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.TripListGridView.dataLoading({
                        url: "api/Trip/GetRecords",
                        model: myTripModel.Trip,
                        models: self.TripList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Trip",
                        BusinessObjectType: TripViewModel,
                        html: "Views/Trip/Trip.html",
                        Method: "New",//New And Search
                        Models: self.TripList,
                        baseObject: null,
                        callback: function () {
                            self.TripListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.TripListClose(args);
            };

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.TripListGridView.dataLoading({
                        url: "api/Trip/GetRecords",
                        model: myTripModel.Trip,
                        models: self.TripList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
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
                    self.TripListGridView.dataLoading({
                        url: "api/Trip/GetRecords",
                        model: myTripModel.Trip,
                        models: self.TripList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.TripList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };
            
            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Trip",
                        BusinessObjectType: TripViewModel,
                        html: "Views/Trip/Trip.html",
                        Models: self.TripList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return TripListViewModel;
    });
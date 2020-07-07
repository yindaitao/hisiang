require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_PrjItemModel: "Views/Models/FI_PrjItemModel",
        FI_PrjItemViewModel: "Views/FI_PrjItem/FI_PrjItemViewModel"
    }
});
define(['Enumerator', 'FI_PrjItemModel','FI_PrjItemViewModel'],
    function (Enumerator, FI_PrjItemModel,FI_PrjItemViewModel) {
        var FI_PrjItemListViewModel = function (app, options) {
            var self = this;
            //模块信息
            self.myName = "FI_PrjItemListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new FI_PrjItemModel();

            //列表
            self.FI_PrjItemListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FI_PrjItemList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.FI_PrjItemListGridView.initializer({
                        objectName: "FI_PrjItemListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FI_PrjItemListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.FI_PrjItemListGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "Code", type: "Descending" }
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
                        BusinessObjectName: "FI_PrjItem",
                        BusinessObjectType: FI_PrjItemViewModel,
                        html: "Views/FI_PrjItem/FI_PrjItem.html",
                        Method: "New",//New And Search
                        Models: self.FI_PrjItemList,
                        baseObject: null,
                        callback: function () {
                            self.FI_PrjItemListGridView.refresh();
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
                app.FI_PrjItemListClose(args);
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
                    self.FI_PrjItemListGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "Code", type: "Descending" }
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
                    self.FI_PrjItemListGridView.dataLoading({
                        url: "api/FI_PrjItem/GetRecords",
                        model: myModel.FI_PrjItem,
                        models: self.FI_PrjItemList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "Code", type: "Descending" }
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
                    var data = ko.toJS(self.FI_PrjItemList());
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
                        BusinessObjectName: "FI_PrjItem",
                        BusinessObjectType: FI_PrjItemViewModel,
                        html: "Views/FI_PrjItem/FI_PrjItem.html",
                        Models: self.FI_PrjItemList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return FI_PrjItemListViewModel;
    });
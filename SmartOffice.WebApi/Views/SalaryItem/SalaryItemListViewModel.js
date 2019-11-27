require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryItemModel: "Views/Models/SalaryItemModel",
        SalaryItemViewModel: "Views/SalaryItem/SalaryItemViewModel"
    }
});
define(['Enumerator', 'SalaryItemModel', 'SalaryItemViewModel'],
    function (Enumerator, SalaryItemModel, SalaryItemViewModel) {
        var SalaryItemListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalaryItemListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var mySalaryItemModel = new SalaryItemModel();

            //列表
            self.SalaryItemListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalaryItemList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.SalaryItemListGridView.initializer({
                        objectName: "SalaryItemListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryItemListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.SalaryItemListGridView.dataLoading({
                        url: "api/SalaryItem/GetRecords",
                        model: mySalaryItemModel.SalaryItem,
                        models: self.SalaryItemList,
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
                        BusinessObjectName: "SalaryItem",
                        BusinessObjectType: SalaryItemViewModel,
                        html: "Views/SalaryItem/SalaryItem.html",
                        Method: "New",//New And Search
                        Models: self.SalaryItemList,
                        baseObject: null,
                        callback: function () {
                            self.SalaryItemListGridView.refresh();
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
                app.SalaryItemListClose(args);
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
                    self.SalaryItemListGridView.dataLoading({
                        url: "api/SalaryItem/GetRecords",
                        model: mySalaryItemModel.SalaryItem,
                        models: self.SalaryItemList,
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
                    self.SalaryItemListGridView.dataLoading({
                        url: "api/SalaryItem/GetRecords",
                        model: mySalaryItemModel.SalaryItem,
                        models: self.SalaryItemList,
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
                    var data = ko.toJS(self.SalaryItemList());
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
                        BusinessObjectName: "SalaryItem",
                        BusinessObjectType: SalaryItemViewModel,
                        html: "Views/SalaryItem/SalaryItem.html",
                        Models: self.SalaryItemList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return SalaryItemListViewModel;
    });
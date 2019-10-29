require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        HolidayDelayModel: "Views/Models/HolidayDelayModel",
        HolidayDelayViewModel: "Views/HolidayDelay/HolidayDelayViewModel"
    }
});
define(['Enumerator', 'HolidayDelayModel', 'HolidayDelayViewModel'],
    function (Enumerator, HolidayDelayModel, HolidayDelayViewModel) {
        var HolidayDelayListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "HolidayDelayListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myHolidayDelayModel = new HolidayDelayModel();

            //列表
            self.HolidayDelayListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.HolidayDelayList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.HolidayDelayListGridView.initializer({
                        objectName: "HolidayDelayListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.HolidayDelayListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.HolidayDelayListGridView.dataLoading({
                        url: "api/HolidayDelay/GetRecords",
                        model: myHolidayDelayModel.HolidayDelay,
                        models: self.HolidayDelayList,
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
                        BusinessObjectName: "HolidayDelay",
                        BusinessObjectType: HolidayDelayViewModel,
                        html: "Views/HolidayDelay/HolidayDelay.html",
                        Method: "New",//New And Search
                        Models: self.HolidayDelayList,
                        baseObject: null,
                        callback: function () {
                            self.HolidayDelayListGridView.refresh();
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
                app.HolidayDelayListClose(args);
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
                    self.HolidayDelayListGridView.dataLoading({
                        url: "api/HolidayDelay/GetRecords",
                        model: myHolidayDelayModel.HolidayDelay,
                        models: self.HolidayDelayList,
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
                    self.HolidayDelayListGridView.dataLoading({
                        url: "api/HolidayDelay/GetRecords",
                        model: myHolidayDelayModel.HolidayDelay,
                        models: self.HolidayDelayList,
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
                    var data = ko.toJS(self.HolidayDelayList());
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
                        BusinessObjectName: "HolidayDelay",
                        BusinessObjectType: HolidayDelayViewModel,
                        html: "Views/HolidayDelay/HolidayDelay.html",
                        Models: self.HolidayDelayList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return HolidayDelayListViewModel;
    });
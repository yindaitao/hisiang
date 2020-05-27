require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        LeaveModel: "Views/Models/LeaveModel",
        LeaveViewModel: "Views/Leave/LeaveViewModel"
    }
});
define(['Enumerator', 'LeaveModel', 'LeaveViewModel'],
    function (Enumerator, LeaveModel, LeaveViewModel) {
        var LeaveListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "LeaveListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myLeaveModel = new LeaveModel();

            //列表
            self.LeaveListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.LeaveList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.LeaveListGridView.initializer({
                        objectName: "LeaveListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.LeaveListGridView.loading();
                        /*ko.utils.arrayForEach(self.LeaveList(), function (item, index) {
                            if (item.HolidayType() === 'IsChangeShifts') {
                                item.HolidayTypeName("加班倒休");
                            }
                        });*/
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.LeaveListGridView.dataLoading({
                        url: "api/Leave/GetRecords",
                        model: myLeaveModel.Leave,
                        models: self.LeaveList,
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
                        BusinessObjectName: "Leave",
                        BusinessObjectType: LeaveViewModel,
                        html: "Views/Leave/Leave.html",
                        Method: "New",//New And Search
                        Models: self.LeaveList,
                        baseObject: null,
                        callback: function () {
                            self.LeaveListGridView.refresh();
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
                app.LeaveListClose(args);
            };

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    self.Conditions = [];
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        Conditions;
                    } else {
                        var thCond = { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCond);
                        self.Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCond);
                    }

                    //gridView 加载数据
                    self.LeaveListGridView.dataLoading({
                        url: "api/Leave/GetRecords",
                        model: myLeaveModel.Leave,
                        models: self.LeaveList,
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

            //时间区间查找时间
            self.seTimeSearchEvent = function (columnName, Stime, Etime) {
                try {

                    self.Conditions=[];
                    var fieldName = columnName.Code;
                    var Conditions = self.Conditions;
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(Stime) || Common.Utilities.isEmpty(Etime)) {
                        Conditions;
                    } else {
                        var thCondS = { FieldName: fieldName, Operation: "GRATER_EQUAL", ConditionValue: Stime, Relationship: "AND" };
                        var thCondE = { FieldName: fieldName, Operation: "LESS_EQUAL", ConditionValue: Etime, Relationship: "AND" };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCondS);
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thCondE);
                        self.Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCondS);
                        self.Conditions = Common.Utilities.ConnectConditions(self.Conditions, thCondE);
                    }
                    //gridView 加载数据
                    self.LeaveListGridView.dataLoading({
                        url: "api/Leave/GetRecords",
                        model: myLeaveModel.Leave,
                        models: self.LeaveList,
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
                    self.LeaveListGridView.dataLoading({
                        url: "api/Leave/GetRecords",
                        model: myLeaveModel.Leave,
                        models: self.LeaveList,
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
                    var data = ko.toJS(self.LeaveList());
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
                        BusinessObjectName: "Leave",
                        BusinessObjectType: LeaveViewModel,
                        html: "Views/Leave/Leave.html",
                        Models: self.LeaveList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return LeaveListViewModel;
    });
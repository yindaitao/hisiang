require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ScheduleModel: "Views/Models/ScheduleModel",
        ScheduleViewModel: "Views/Schedule/ScheduleViewModel",
        ScheduleChangingPlanViewModel: "Views/Schedule/ScheduleChangingPlanViewModel"
    }
});
define(['Enumerator', 'ScheduleModel', 'ScheduleViewModel','ScheduleChangingPlanViewModel'],
    function (Enumerator, ScheduleModel, ScheduleViewModel, ScheduleChangingPlanViewModel) {
        var ScheduleListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ScheduleListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new ScheduleModel();

            //列表
            self.ScheduleGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ScheduleList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
            ];

            //有需要保存的数据
            self.isSave = myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ScheduleGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.ScheduleGridView.initializer({
                        objectName: "ScheduleGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.ScheduleGridView.dataLoading({
                        url: "api/Schedule/GetRecords",
                        model: myModel.Schedule,
                        models: self.ScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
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
                        Method: "New",
                        BusinessObjectName: "Schedule",
                        BusinessObjectType: ScheduleViewModel,
                        html: "Views/Schedule/Schedule.html",
                        Models: self.ScheduleList,
                        baseObject: null,
                        callback: function () {
                            self.ScheduleGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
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
                    self.ScheduleGridView.dataLoading({
                        url: "api/Schedule/GetRecords",
                        model: myModel.Schedule,
                        models: self.ScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ScheduleGridView.dataLoading({
                        url: "api/Schedule/GetRecords",
                        model: myModel.Schedule,
                        models: self.ScheduleList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    var data = ko.toJS(self.ScheduleList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ScheduleListClose(args);
                        }
                    });
                }
                else {
                    app.ScheduleListClose(args);
                }
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Schedule",
                        BusinessObjectType: ScheduleViewModel,
                        html: "Views/Schedule/Schedule.html",
                        Models: self.ScheduleList,
                        baseObject: line,
                        callback: function () {
                            self.ScheduleGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //添加人员变动计划
            self.addChangePlan = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        modelForm: true,
                        BusinessObjectName: "ScheduleChangingPlan",
                        BusinessObjectType: ScheduleChangingPlanViewModel,
                        html: "Views/Schedule/ScheduleChangingPlan.html",
                        Method: "Search",
                        Models: self.ScheduleList,
                        baseObject: {},
                        callback: function () {
                            //self.SalaryItemGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return ScheduleListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalarySolutionModel: "Views/Models/SalarySolutionModel",
        SalarySolutionViewModel: "Views/HR/SalarySolution/SalarySolutionViewModel"
    }
});
define(['Enumerator', 'SalarySolutionModel', 'SalarySolutionViewModel'],
    function (Enumerator, SalarySolutionModel, SalarySolutionViewModel) {
        var SalarySolutionListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "SalarySolutionListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var mySalarySolutionModel = new SalarySolutionModel();

            //列表
            self.SalarySolutionListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.SalarySolutionList = ko.observableArray();

            //通用查询条件
            self.Conditions = [{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: 'N', Relationship: "AND" }];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.SalarySolutionListGridView.initializer({
                        objectName: "SalarySolutionListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalarySolutionListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.SalarySolutionListGridView.dataLoading({
                        url: "api/SalarySolution/GetRecordsByAuthor",
                        model: mySalarySolutionModel.SalarySolution,
                        models: self.SalarySolutionList,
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
                        BusinessObjectName: "SalarySolution",
                        BusinessObjectType: SalarySolutionViewModel,
                        html: "Views/HR/SalarySolution/SalarySolution.html",
                        Method: "New",//New And Search
                        Models: self.SalarySolutionList,
                        baseObject: null,
                        callback: function () {
                            self.SalarySolutionListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            //模板创建
            self.mySpareEvent1 = function () {
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: '1', Relationship: "OR" },
                            { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: '2', Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/SalarySolution/GetRecordsNoCompanyId", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        ko.utils.arrayForEach(response.data, function (item, index) {
                            var args = {
                                app: app,
                                Method: "SearchAdd",
                                BusinessObjectName: "SalarySolution",
                                BusinessObjectType: SalarySolutionViewModel,
                                html: "Views/HR/SalarySolution/SalarySolution.html",
                                Models: self.SalarySolutionList,
                                baseObject: { DocEntry: ko.observable(item.DocEntry) }
                            };
                            Common.Utilities.show(args);
                        });
                    }
                }, function (error) {
                    throw error;
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.SalarySolutionListClose(args);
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
                    self.SalarySolutionListGridView.dataLoading({
                        url: "api/SalarySolution/GetRecordsByAuthor",
                        model: mySalarySolutionModel.SalarySolution,
                        models: self.SalarySolutionList,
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
                    self.SalarySolutionListGridView.dataLoading({
                        url: "api/SalarySolution/GetRecordsByAuthor",
                        model: mySalarySolutionModel.SalarySolution,
                        models: self.SalarySolutionList,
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
                    var data = ko.toJS(self.SalarySolutionList());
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
                        BusinessObjectName: "SalarySolution",
                        BusinessObjectType: SalarySolutionViewModel,
                        html: "Views/HR/SalarySolution/SalarySolution.html",
                        Models: self.SalarySolutionList,
                        baseObject: line,
                        callback: function () {
                            self.SalarySolutionListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return SalarySolutionListViewModel;
    });
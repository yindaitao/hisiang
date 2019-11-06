require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RecruitRequestModel: "Views/Models/RecruitRequestModel",
        RecruitRequestViewModel: "Views/RecruitRequest/RecruitRequestViewModel"
    }
});
define(['Enumerator', 'RecruitRequestModel', 'RecruitRequestViewModel'],
    function (Enumerator, RecruitRequestModel, RecruitRequestViewModel) {
        var RecruitRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "RecruitRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myRecruitRequestModel = new RecruitRequestModel();

            //列表
            self.RecruitRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.RecruitRequestList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.RecruitRequestListGridView.initializer({
                        objectName: "RecruitRequestListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.RecruitRequestListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.RecruitRequestListGridView.dataLoading({
                        url: "api/RecruitRequest/GetRecords",
                        model: myRecruitRequestModel.RecruitRequest,
                        models: self.RecruitRequestList,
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
                        BusinessObjectName: "RecruitRequest",
                        BusinessObjectType: RecruitRequestViewModel,
                        html: "Views/RecruitRequest/RecruitRequest.html",
                        Method: "New",//New And Search
                        Models: self.RecruitRequestList,
                        baseObject: null,
                        callback: function () {
                            self.RecruitRequestListGridView.refresh();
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
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var RecruitRequest = self.RecruitRequestListGridView.selectedRow;
                    RecruitRequest.UIStatus("Delete");
                    Common.Utilities.ajax("/api/RecruitRequest/Save", ko.toJSON(RecruitRequest), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.RecruitRequestListGridView.dataLoading({
                                url: "api/RecruitRequest/GetRecords",
                                model: myRecruitRequestModel.RecruitRequest,
                                models: self.RecruitRequestList,
                                data: {
                                    LoadChildren: "NoLoad",
                                    Conditions: self.Conditions,
                                },
                            });
                        }
                        else {
                            throw response.data;
                        }
                    }, function (e) {
                        app.message(e);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.RecruitRequestListClose(args);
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
                    self.RecruitRequestListGridView.dataLoading({
                        url: "api/RecruitRequest/GetRecords",
                        model: myRecruitRequestModel.RecruitRequest,
                        models: self.RecruitRequestList,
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
                    self.RecruitRequestListGridView.dataLoading({
                        url: "api/RecruitRequest/GetRecords",
                        model: myRecruitRequestModel.RecruitRequest,
                        models: self.RecruitRequestList,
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
                    var data = ko.toJS(self.RecruitRequestList());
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
                        BusinessObjectName: "RecruitRequest",
                        BusinessObjectType: RecruitRequestViewModel,
                        html: "Views/RecruitRequest/RecruitRequest.html",
                        Models: self.RecruitRequestList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return RecruitRequestListViewModel;
    });
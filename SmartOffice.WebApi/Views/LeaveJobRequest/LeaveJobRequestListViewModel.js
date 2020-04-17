require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        LeaveJobRequestModel: "Views/Models/LeaveJobRequestModel",
        LeaveJobRequestViewModel: "Views/LeaveJobRequest/LeaveJobRequestViewModel"
    }
});
define(['Enumerator', 'LeaveJobRequestModel', 'LeaveJobRequestViewModel'],
    function (Enumerator, LeaveJobRequestModel, LeaveJobRequestViewModel) {
        var LeaveJobRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "LeaveJobRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myLeaveJobRequestModel = new LeaveJobRequestModel();

            //列表
            self.LeaveJobRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.LeaveJobRequestList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.LeaveJobRequestListGridView.initializer({
                        objectName: "LeaveJobRequestListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.LeaveJobRequestListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.LeaveJobRequestListGridView.dataLoading({
                        url: "api/LeaveJobRequest/GetRecords",
                        model: myLeaveJobRequestModel.LeaveJobRequest,
                        models: self.LeaveJobRequestList,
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
                        BusinessObjectName: "LeaveJobRequest",
                        BusinessObjectType: LeaveJobRequestViewModel,
                        html: "Views/LeaveJobRequest/LeaveJobRequest.html",
                        Method: "New",//New And Search
                        Models: self.LeaveJobRequestList,
                        baseObject: null,
                        callback: function () {
                            self.LeaveJobRequestListGridView.refresh();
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
                    var LeaveJobRequest = self.LeaveJobRequestListGridView.selectedRow;
                    LeaveJobRequest.UIStatus("Delete");
                    Common.Utilities.ajax("/api/LeaveJobRequest/Save", ko.toJSON(LeaveJobRequest), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.LeaveJobRequestListGridView.dataLoading({
                                url: "api/LeaveJobRequest/GetRecords",
                                model: myLeaveJobRequestModel.LeaveJobRequest,
                                models: self.LeaveJobRequestList,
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
                app.LeaveJobRequestListClose(args);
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
                    self.LeaveJobRequestListGridView.dataLoading({
                        url: "api/LeaveJobRequest/GetRecords",
                        model: myLeaveJobRequestModel.LeaveJobRequest,
                        models: self.LeaveJobRequestList,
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
                    self.LeaveJobRequestListGridView.dataLoading({
                        url: "api/LeaveJobRequest/GetRecords",
                        model: myLeaveJobRequestModel.LeaveJobRequest,
                        models: self.LeaveJobRequestList,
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
                    var data = ko.toJS(self.LeaveJobRequestList());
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
                        BusinessObjectName: "LeaveJobRequest",
                        BusinessObjectType: LeaveJobRequestViewModel,
                        html: "Views/LeaveJobRequest/LeaveJobRequest.html",
                        Models: self.LeaveJobRequestList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return LeaveJobRequestListViewModel;
    });
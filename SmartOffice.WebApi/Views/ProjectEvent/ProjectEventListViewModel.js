require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ProjectEventModel: "Views/Models/ProjectEventModel",
        ProjectEventViewModel: "Views/ProjectEvent/ProjectEventViewModel",
    },
});
define(['Enumerator', 'ProjectEventModel', 'ProjectEventViewModel'],
    function (Enumerator, ProjectEventModel, ProjectEventViewModel) {
        var ProjectEventListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ProjectEventListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myProjectEventModel = new ProjectEventModel();

            //列表
            self.ProjectEventListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ProjectEventList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.ProjectEventListGridView.initializer({
                        objectName: "ProjectEventListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 15,
                    });

                    //gridView 加载数据
                    self.ProjectEventListGridView.dataLoading({
                        url: "api/ProjectEvent/GetRecords",
                        model: myProjectEventModel.ProjectEvent,
                        models: self.ProjectEventList,
                        data: {
                            LoadChildren: "NoLoad",
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ProjectEventListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, ProjectEvent) {
                var args = {
                    modelId: options.modelId,
                };
                app.ProjectEventListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ProjectEvent",
                        BusinessObjectType: ProjectEventViewModel,
                        html: "Views/ProjectEvent/ProjectEvent.html",
                        baseObject: value,
                        callback: function () {
                            self.ProjectEventListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteProjectEvent = function () {
                try {
                    app.loading(true);

                    //获取选中行的 DocEntry
                    var ProjectEvent = self.ProjectEventListGridView.selectedRow;

                    if (ProjectEvent.Closed() === 'Yes') {
                        app.message("已关闭问题不能刪除");
                        return false;
                    }
                    ProjectEvent.UIStatus("Delete");
                    Common.Utilities.ajax("/api/ProjectEvent/Save", ko.toJSON(ProjectEvent), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.ProjectEventListGridView.dataLoading({
                                url: "api/ProjectEvent/GetRecords",
                                model: myProjectEventModel.ProjectEvent,
                                models: self.ProjectEventList,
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

            //添加事件
            self.newProjectEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "ProjectEvent",
                        BusinessObjectType: ProjectEventViewModel,
                        html: "Views/ProjectEvent/ProjectEvent.html",
                        Method: "New",//New And Search
                        Models: self.ProjectEventList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }

            //搜索
            //self.searchProjectEvent = function (columnName, fieldValue) {
            //    try {
            //        var conds = [];
            //        if (!Common.Utilities.isEmpty(fieldValue)) {
            //            if (Common.Utilities.isEmpty(columnName.Code)) {
            //                app.message("请选择查询依据的字段名称");
            //                return;
            //            }
            //            conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
            //        }
            //        self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
            //        //gridView 加载数据
            //        self.ProjectEventListGridView.dataLoading({
            //            url: "api/ProjectEvent/GetRecords",
            //            model: myProjectEventModel.ProjectEvent,
            //            models: self.ProjectEventList,
            //            data: {
            //                LoadChildren: "NoLoad",
            //                Conditions: conds,
            //            }
            //        });
            //    } catch (e) {
            //        app.message(e);
            //    }
            //}
            self.searchProjectEvent = function (columnName, fieldValue) {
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
                    self.ProjectEventListGridView.dataLoading({
                        url: "api/ProjectEvent/GetRecords",
                        model: myProjectEventModel.ProjectEvent,
                        models: self.ProjectEventList,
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


            //advancedSearchProjectEvent
            self.advancedSearchProjectEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ProjectEventListGridView.dataLoading({
                        url: "api/ProjectEvent/GetRecords",
                        model: myProjectEventModel.ProjectEvent,
                        models: self.ProjectEventList,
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

            //advancedSearchProjectEvent
            //self.advancedSearchProjectEvent = function (cons) {
            //    try {
            //        cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
            //        //gridView 加载数据
            //        self.BorrowRequestListGridView.dataLoading({
            //            url: "api/BorrowRequest/GetRecords",
            //            model: myBorrowRequestModel.BorrowRequest,
            //            models: self.BorrowRequestList,
            //            data: {

            //                LoadChildren: "NoLoad",
            //                Conditions: cons,
            //                Sorts: [
            //                    { FieldName: "DocEntry", type: "Descending" }
            //                ]
            //            },
            //        });
            //    } catch (e) {
            //        app.message(e);
            //    }
            //}

            //导出
            self.exportProjectEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ProjectEventList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return ProjectEventListViewModel;
    });
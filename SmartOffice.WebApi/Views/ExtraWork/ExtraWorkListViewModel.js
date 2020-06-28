require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExtraWorkModel: "Views/Models/ExtraWorkModel",
        ExtraWorkViewModel: "Views/ExtraWork/ExtraWorkViewModel"
    }
});
define(['Enumerator', 'ExtraWorkModel', 'ExtraWorkViewModel'],
    function (Enumerator, ExtraWorkModel, ExtraWorkViewModel) {
        var ExtraWorkListViewModel = function (app, options) {
            var self = this;
            //模块信息
            self.myName = "ExtraWorkListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new ExtraWorkModel();

            //列表
            self.ExtraWorkListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ExtraWorkList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ExtraWorkListGridView.initializer({
                        objectName: "ExtraWorkListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ExtraWorkListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.ExtraWorkListGridView.dataLoading({
                        url: "api/ExtraWork/GetRecords",
                        model: myModel.ExtraWork,
                        models: self.ExtraWorkList,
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
                        BusinessObjectName: "ExtraWork",
                        BusinessObjectType: ExtraWorkViewModel,
                        html: "Views/ExtraWork/ExtraWork.html",
                        Method: "New",//New And Search
                        Models: self.ExtraWorkList,
                        baseObject: null,
                        callback: function () {
                            self.ExtraWorkListGridView.refresh();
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
                app.ExtraWorkListClose(args);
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
                    self.ExtraWorkListGridView.dataLoading({
                        url: "api/ExtraWork/GetRecords",
                        model: myModel.ExtraWork,
                        models: self.ExtraWorkList,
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
                    self.ExtraWorkListGridView.dataLoading({
                        url: "api/ExtraWork/GetRecords",
                        model: myModel.ExtraWork,
                        models: self.ExtraWorkList,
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

            //导出
            self.exportEvent = function () {
                try {
                    var conds = [];
                    var args = {
                        isSingle: false,
                        title: "请选择导出列",
                        parentModelId: self.modelId,
                        primaryKey: "DocEntry",
                        init: {
                            fields: [
                                { name: "ColumnName", description: "列名", width: 100 },
                                { name: "FieldName", description: "字段名", width: 80 }
                            ]
                        },
                        model: function (entity) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.ColumnName = ko.observable(entity.Code);
                            myself.FieldName = ko.observable(entity.Name);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: []
                        },
                        selectedCallBack: function (selectedDatas) {
                            //选中执行
                            console.log("选中数据");
                            console.log(selectedDatas);
                        },
                        noSelectedValueCallBack: function () {
                            //未选中
                        }
                    };
                    Common.ExportExcelForm.show(app, args);
                } catch (e) {
                    app.message(e);
                }

                /*try {
                    var data = ko.toJS(self.ExtraWorkList());
                    Common.Utilities.downloadForJS(data);
                } catch (e) {
                    app.message(e);
                }*/
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "SearchApproved",
                        BusinessObjectName: "ExtraWork",
                        BusinessObjectType: ExtraWorkViewModel,
                        html: "Views/ExtraWork/ExtraWork.html",
                        Models: self.ExtraWorkList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return ExtraWorkListViewModel;
    });
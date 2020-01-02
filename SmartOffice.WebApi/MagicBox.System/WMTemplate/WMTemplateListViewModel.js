require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WMTemplateModel: "MagicBox.System/Models/WMTemplateModel",
        WMTemplateViewModel: "MagicBox.System/WMTemplate/WMTemplateViewModel"
    }
});
define(['Enumerator', 'WMTemplateModel', 'WMTemplateViewModel'],
    function (Enumerator, WMTemplateModel, WMTemplateViewModel) {
        var WMTemplateListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WMTemplateListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new WMTemplateModel();

            //列表
            self.WMTemplateGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.WMTemplateList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
            ];

            //有需要保存的数据
            self.isSave = myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WMTemplateGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.WMTemplateGridView.initializer({
                        objectName: "WMTemplateGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.WMTemplateGridView.dataLoading({
                        url: "api/WMTemplate/GetRecords",
                        model: myModel.WMTemplate,
                        models: self.WMTemplateList,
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
                        BusinessObjectName: "WMTemplate",
                        BusinessObjectType: WMTemplateViewModel,
                        html: "MagicBox.System/WMTemplate/WMTemplate.html",
                        Models: self.WMTemplateList,
                        baseObject: null,
                        callback: function () {
                            self.WMTemplateGridView.refresh();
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
                    self.WMTemplateGridView.dataLoading({
                        url: "api/WMTemplate/GetRecords",
                        model: myModel.WMTemplate,
                        models: self.WMTemplateList,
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
                    self.WMTemplateGridView.dataLoading({
                        url: "api/WMTemplate/GetRecords",
                        model: myModel.WMTemplate,
                        models: self.WMTemplateList,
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
                    var data = ko.toJS(self.WMTemplateList());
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
                            app.WMTemplateListClose()(args);
                        }
                    });
                }
                else {
                    app.WMTemplateListClose(args);
                }
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "WMTemplate",
                        BusinessObjectType: WMTemplateViewModel,
                        html: "MagicBox.System/WMTemplate/WMTemplate.html",
                        Models: self.WMTemplateList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return WMTemplateListViewModel;
    });
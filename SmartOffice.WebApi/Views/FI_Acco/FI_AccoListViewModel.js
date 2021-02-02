require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_AccoModel: "Views/Models/FI_AccoModel",
        FI_AccoViewModel: "Views/FI_Acco/FI_AccoViewModel"
    }
});
define(['Enumerator', 'FI_AccoModel','FI_AccoViewModel'],
    function (Enumerator, FI_AccoModel,FI_AccoViewModel) {
        var FI_AccoListViewModel = function (app, options) {
            var self = this;
            //模块信息
            self.myName = "FI_AccoListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new FI_AccoModel();

            //列表
            self.FI_AccoListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FI_AccoList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.FI_AccoListGridView.initializer({
                        objectName: "FI_AccoListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FI_AccoListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.Conditions.push({ FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() });
                    self.FI_AccoListGridView.dataLoading({
                        url: "api/FI_Acco/GetRecords",
                        model: myModel.FI_Acco,
                        models: self.FI_AccoList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "Code", type: "Ascending" }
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
                        BusinessObjectName: "FI_Acco",
                        BusinessObjectType: FI_AccoViewModel,
                        html: "Views/FI_Acco/FI_Acco.html",
                        Method: "New",//New And Search
                        Models: self.FI_AccoList,
                        baseObject: null,
                        callback: function () {
                            self.FI_AccoListGridView.refresh();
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
                app.FI_AccoListClose(args);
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
                    self.FI_AccoListGridView.dataLoading({
                        url: "api/FI_Acco/GetRecords",
                        model: myModel.FI_Acco,
                        models: self.FI_AccoList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "Code", type: "Ascending" }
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
                    self.FI_AccoListGridView.dataLoading({
                        url: "api/FI_Acco/GetRecords",
                        model: myModel.FI_Acco,
                        models: self.FI_AccoList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "Code", type: "Ascending" }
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
                    var data = ko.toJS(self.FI_AccoList());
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
                        BusinessObjectName: "FI_Acco",
                        BusinessObjectType: FI_AccoViewModel,
                        html: "Views/FI_Acco/FI_Acco.html",
                        Models: self.FI_AccoList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return FI_AccoListViewModel;
    });
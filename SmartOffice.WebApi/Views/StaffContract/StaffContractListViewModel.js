require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        StaffContractModel: "Views/Models/StaffContractModel",
        StaffContractViewModel: "Views/StaffContract/StaffContractViewModel"
    }
});
define(['Enumerator', 'StaffContractModel', 'StaffContractViewModel'],
    function (Enumerator, StaffContractModel, StaffContractViewModel) {
        var StaffContractListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "StaffContractListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myStaffContractModel = new StaffContractModel();

            //列表
            self.StaffContractListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.StaffContractList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.StaffContractListGridView.initializer({
                        objectName: "StaffContractListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.StaffContractListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.StaffContractListGridView.dataLoading({
                        url: "api/StaffContract/GetRecords",
                        model: myStaffContractModel.StaffContract,
                        models: self.StaffContractList,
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
                        BusinessObjectName: "StaffContract",
                        BusinessObjectType: StaffContractViewModel,
                        html: "Views/StaffContract/StaffContract.html",
                        Method: "New",//New And Search
                        Models: self.StaffContractList,
                        baseObject: null,
                        callback: function () {
                            self.StaffContractListGridView.refresh();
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
                app.StaffContractListClose(args);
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
                    self.StaffContractListGridView.dataLoading({
                        url: "api/StaffContract/GetRecords",
                        model: myStaffContractModel.StaffContract,
                        models: self.StaffContractList,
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
                    self.StaffContractListGridView.dataLoading({
                        url: "api/StaffContract/GetRecords",
                        model: myStaffContractModel.StaffContract,
                        models: self.StaffContractList,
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
                    var data = ko.toJS(self.StaffContractList());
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
                        BusinessObjectName: "StaffContract",
                        BusinessObjectType: StaffContractViewModel,
                        html: "Views/StaffContract/StaffContract.html",
                        Models: self.StaffContractList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return StaffContractListViewModel;
    });
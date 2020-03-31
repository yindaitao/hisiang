require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContractModel: "Views/Models/ContractModel",
        ContractViewModel: "Views/Contract/ContractViewModel"
    }
});
define(['Enumerator', 'ContractModel', 'ContractViewModel'],
    function (Enumerator, ContractModel, ContractViewModel) {
        var ContractListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ContractListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myContractModel = new ContractModel();

            //列表
            self.ContractListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ContractList = ko.observableArray();

            //通用查询条件
            self.Conditions = [{ FieldName: "BaseType", Operation: "EQUAL", ConditionValue: options.baseObject.BaseType(), Relationship: "AND" }];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ContractListGridView.initializer({
                        objectName: "ContractListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ContractListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.ContractListGridView.dataLoading({
                        url: "api/Contract/GetRecords",
                        model: myContractModel.Contract,
                        models: self.ContractList,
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
                        BusinessObjectName: "Contract",
                        BusinessObjectType: ContractViewModel,
                        html: "Views/Contract/Contract.html",
                        Method: "New",//New And Search
                        Models: self.ContractList,
                        baseObject: null,
                        callback: function () {
                            self.ContractListGridView.refresh();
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
                    var Contract = self.ContractListGridView.selectedRow;
                    Contract.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Contract/Save", ko.toJSON(Contract), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.ContractListGridView.dataLoading({
                                url: "api/Contract/GetRecords",
                                model: myContractModel.Contract,
                                models: self.ContractList,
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
                if (options.modelType === "CustomerContractList") {
                    app.CustomerContractListClose(args);
                }
                if (options.modelType === "VonderContractList") {
                    app.VonderContractListClose(args);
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
                    self.ContractListGridView.dataLoading({
                        url: "api/Contract/GetRecords",
                        model: myContractModel.Contract,
                        models: self.ContractList,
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
                    self.ContractListGridView.dataLoading({
                        url: "api/Contract/GetRecords",
                        model: myContractModel.Contract,
                        models: self.ContractList,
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
                    var data = ko.toJS(self.ContractList());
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
                        BusinessObjectName: "Contract",
                        BusinessObjectType: ContractViewModel,
                        html: "Views/Contract/Contract.html",
                        Models: self.ContractList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return ContractListViewModel;
    });
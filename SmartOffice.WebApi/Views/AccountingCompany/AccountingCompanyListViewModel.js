require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AccountingCompanyModel: "Views/Models/AccountingCompanyModel",
        AccountingCompanyViewModel: "Views/AccountingCompany/AccountingCompanyViewModel"
    }
});
define(['Enumerator', 'AccountingCompanyModel', 'AccountingCompanyViewModel'],
    function (Enumerator, AccountingCompanyModel, AccountingCompanyViewModel) {
        var AccountingCompanyListViewModel = function (app, options) {
            var self = this;
            //模块信息
            self.myName = "AccountingCompanyListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new AccountingCompanyModel();

            //列表
            self.AccountingCompanyGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AccountingCompanyList = ko.observableArray();

            //通用查询条件
            self.Conditions = [{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }];

            //有需要保存的数据
            self.isSave = myModel.Status;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AccountingCompanyGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 初始化
                    self.AccountingCompanyGridView.initializer({
                        objectName: "AccountingCompanyGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据
                    self.AccountingCompanyGridView.dataLoading({
                        url: "api/AccountingCompany/GetRecords",
                        model: myModel.AccountingCompany,
                        models: self.AccountingCompanyList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "VisOrder", type: "Ascending" }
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
                        Method: "New",
                        BusinessObjectName: "AccountingCompany",
                        BusinessObjectType: AccountingCompanyViewModel,
                        html: "Views/AccountingCompany/AccountingCompany.html",
                        Models: self.AccountingCompanyList,
                        baseObject: null,
                        callback: function () {
                            self.AccountingCompanyGridView.refresh();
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
                    self.AccountingCompanyGridView.dataLoading({
                        url: "api/AccountingCompany/GetRecords",
                        model: myModel.AccountingCompany,
                        models: self.AccountingCompanyList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "VisOrder", type: "Ascending" }
                            ]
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
                    self.AccountingCompanyGridView.dataLoading({
                        url: "api/AccountingCompany/GetRecords",
                        model: myModel.AccountingCompany,
                        models: self.AccountingCompanyList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                { FieldName: "VisOrder", type: "Ascending" }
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
                    var data = ko.toJS(self.AccountingCompanyList());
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
                            app.AccountingCompanyListClose(args);
                        }
                    });
                }
                else {
                    app.AccountingCompanyListClose(args);
                }
            };

            //打开订单详情模块
            self.showDetail = function (line) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "AccountingCompany",
                        BusinessObjectType: AccountingCompanyViewModel,
                        html: "Views/AccountingCompany/AccountingCompany.html",
                        Models: self.AccountingCompanyList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

        };
        return AccountingCompanyListViewModel;
    });
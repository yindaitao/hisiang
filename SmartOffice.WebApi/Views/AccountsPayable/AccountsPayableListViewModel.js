require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AccountsPayableModel: "Views/Models/AccountsPayableModel",
        AccountsPayableViewModel: "Views/AccountsPayable/AccountsPayableViewModel",
    },
});
define(['Enumerator', 'AccountsPayableModel', 'AccountsPayableViewModel'],
    function (Enumerator, AccountsPayableModel, AccountsPayableViewModel) {
        var AccountsPayableListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "AccountsPayableListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myAccountsPayableModel = new AccountsPayableModel();

            //列表
            self.AccountsPayableListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.AccountsPayableList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.AccountsPayableListGridView.initializer({
                        objectName: "AccountsPayableListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AccountsPayableListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.AccountsPayableListGridView.dataLoading({
                        url: "api/AccountsPayable/GetRecords",
                        model: myAccountsPayableModel.AccountsPayable,
                        models: self.AccountsPayableList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.AccountsPayableListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "AccountsPayable",
                        BusinessObjectType: AccountsPayableViewModel,
                        html: "Views/AccountsPayable/AccountsPayable.html",
                        Models: self.AccountsPayableList,
                        baseObject: value,
                        callback: function () {
                            self.AccountsPayableListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "AccountsPayable",
                        BusinessObjectType: AccountsPayableViewModel,
                        html: "Views/AccountsPayable/AccountsPayable.html",
                        Method: "New",//New And Search
                        Models: self.AccountsPayableList,
                        baseObject: null,
                        callback: function () {
                            self.AccountsPayableListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //gridView 加载数据
                    self.AccountsPayableListGridView.dataLoading({
                        url: "api/AccountsPayable/GetRecords",
                        model: myAccountsPayableModel.AccountsPayable,
                        models: self.AccountsPayableList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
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
                    self.AccountsPayableListGridView.dataLoading({
                        url: "api/AccountsPayable/GetRecords",
                        model: myAccountsPayableModel.AccountsPayable,
                        models: self.AccountsPayableList,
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

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.AccountsPayableList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return AccountsPayableListViewModel;
    });
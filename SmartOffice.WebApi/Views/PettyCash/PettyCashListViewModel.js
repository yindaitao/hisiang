require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PettyCashModel: "Views/Models/PettyCashModel",
        PettyCashViewModel: "Views/PettyCash/PettyCashViewModel",
        PettyCashDetailsViewModel: "Views/PettyCash/PettyCashDetailsViewModel"
    }
});
define(['Enumerator', 'PettyCashModel', 'PettyCashViewModel', 'PettyCashDetailsViewModel'],
    function (Enumerator, PettyCashModel, PettyCashViewModel, PettyCashDetailsViewModel) {
        var PettyCashListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "PettyCashListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myPettyCashModel = new PettyCashModel();

            //列表
            self.PettyCashListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.PettyCashList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.PettyCashListGridView.initializer({
                        objectName: "PettyCashListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PettyCashListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.PettyCashListGridView.dataLoading({
                        url: "api/PettyCash/GetRecords",
                        model: myPettyCashModel.PettyCash,
                        models: self.PettyCashList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
                        }
                    });

                  

                } catch (e) {
                    app.message(e);
                }
            };
            

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.PettyCashListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "PettyCash",
                        BusinessObjectType: PettyCashViewModel,
                        html: "Views/PettyCash/PettyCash.html",
                        Models: self.PettyCashList,
                        baseObject: value,
                        callback: function () {
                            self.PettyCashListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "PettyCash",
                        BusinessObjectType: PettyCashViewModel,
                        html: "Views/PettyCash/PettyCash.html",
                        Method: "New",//New And Search
                        Models: self.PettyCashList,
                        baseObject: null,
                        callback: function () {
                            self.PettyCashListGridView.refresh();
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
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }

                        conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });
                    //self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.PettyCashListGridView.dataLoading({
                        url: "api/PettyCash/GetPettyCash",
                        model: myPettyCashModel.PettyCash,
                        models: self.PettyCashList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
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
                    self.PettyCashListGridView.dataLoading({
                        url: "api/PettyCash/GetPettyCash",
                        model: myPettyCashModel.PettyCash,
                        models: self.PettyCashList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.PettyCashList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            };

            //添加事件
            self.newLineEvent = function () {
                try {
                    app.loading(true);
                    var line = self.PettyCashListGridView.selectedRow;
                    if (Common.Utilities.isEmpty(line)) {
                        app.message("未选中行");
                        return;
                    }
                    var args = {
                        app: app,
                        BusinessObjectName: "PettyCashDetails",
                        BusinessObjectType: PettyCashDetailsViewModel,
                        html: "Views/PettyCash/PettyCashDetails.html",
                        Method: "New",
                        Models: self.PettyCashList,
                        baseObject: line,
                        callback: function () {
                            self.PettyCashListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return PettyCashListViewModel;
    });
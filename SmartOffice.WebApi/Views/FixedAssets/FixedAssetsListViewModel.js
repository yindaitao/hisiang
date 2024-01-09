require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FixedAssetsModel: "Views/Models/FixedAssetsModel",
        FixedAssetsViewModel: "Views/FixedAssets/FixedAssetsViewModel"
    },
});
define(['Enumerator', 'FixedAssetsModel', 'FixedAssetsViewModel'],
    function (Enumerator, FixedAssetsModel, FixedAssetsViewModel) {
        var FixedAssetsListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "FixedAssetsListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myFixedAssetsModel = new FixedAssetsModel();

            //列表
            self.FixedAssetsListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FixedAssetsList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.FixedAssetsListGridView.initializer({
                        objectName: "FixedAssetsListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FixedAssetsListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.FixedAssetsListGridView.dataLoading({
                        url: "api/FixedAssets/GetRecords",
                        model: myFixedAssetsModel.FixedAssets,
                        models: self.FixedAssetsList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions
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
                app.FixedAssetsListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "FixedAssets",
                        BusinessObjectType: FixedAssetsViewModel,
                        html: "Views/FixedAssets/FixedAssets.html",
                        Models: self.FixedAssetsList,
                        baseObject: value,
                        callback: function () {
                            self.FixedAssetsListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var FixedAssets = self.FixedAssetsListGridView.selectedRow;
                    FixedAssets.UIStatus("Delete");
                    Common.Utilities.ajax("/api/FixedAssets/Save", ko.toJSON(FixedAssets), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.FixedAssetsListGridView.dataLoading({
                                url: "api/FixedAssets/GetRecords",
                                model: myFixedAssetsModel.FixedAssets,
                                models: self.FixedAssetsList,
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
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "FixedAssets",
                        BusinessObjectType: FixedAssetsViewModel,
                        html: "Views/FixedAssets/FixedAssets.html",
                        Method: "New",//New And Search
                        Models: self.FixedAssetsList,
                        baseObject: null,
                        callback: function () {
                            self.FixedAssetsListGridView.refresh();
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
                    self.Conditions.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.FixedAssetsListGridView.dataLoading({
                        url: "api/FixedAssets/GetRecords",
                        model: myFixedAssetsModel.FixedAssets,
                        models: self.FixedAssetsList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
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
                    self.FixedAssetsListGridView.dataLoading({
                        url: "api/FixedAssets/GetRecords",
                        model: myFixedAssetsModel.FixedAssets,
                        models: self.FixedAssetsList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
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
                    var data = ko.toJS(self.FixedAssetsList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return FixedAssetsListViewModel;
    });
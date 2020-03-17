require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        KnowladgeModel: "Views/Models/KnowladgeModel",
        KnowladgeViewModel: "Views/Knowladge/KnowladgeViewModel",
    },
});
define(['Enumerator', 'KnowladgeModel', 'KnowladgeViewModel'],
    function (Enumerator, KnowladgeModel, KnowladgeViewModel) {
        var KnowladgeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "KnowladgeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myKnowladgeModel = new KnowladgeModel();

            //列表
            self.KnowladgeListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.KnowladgeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.KnowladgeListGridView.initializer({
                        objectName: "KnowladgeListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 15,
                    });

                    //gridView 加载数据
                    self.KnowladgeListGridView.dataLoading({
                        url: "api/Knowladge/GetRecords",
                        model: myKnowladgeModel.Knowladge,
                        models: self.KnowladgeList,
                        data: {
                            LoadChildren: "NoLoad",
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.KnowladgeListGridView.loading();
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
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.KnowladgeListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Knowladge",
                        BusinessObjectType: KnowladgeViewModel,
                        html: "Views/Knowladge/Knowladge.html",
                        baseObject: value,
                        callback: function () {
                            self.KnowladgeListGridView.refresh();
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
                    var Knowladge = self.KnowladgeListGridView.selectedRow;
                    Knowladge.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Knowladge/Save", ko.toJSON(Knowladge), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.KnowladgeListGridView.dataLoading({
                                url: "api/Knowladge/GetRecords",
                                model: myKnowladgeModel.Knowladge,
                                models: self.KnowladgeList,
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
                        BusinessObjectName: "Knowladge",
                        BusinessObjectType: KnowladgeViewModel,
                        html: "Views/Knowladge/Knowladge.html",
                        Method: "New",//New And Search
                        Models: self.KnowladgeList,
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
                    self.KnowladgeListGridView.dataLoading({
                        url: "api/Knowladge/GetRecords",
                        model: myKnowladgeModel.Knowladge,
                        models: self.KnowladgeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            }


            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.KnowladgeListGridView.dataLoading({
                        url: "api/Knowladge/GetRecords",
                        model: myKnowladgeModel.Knowladge,
                        models: self.KnowladgeList,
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
                    var data = ko.toJS(self.KnowladgeList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return KnowladgeListViewModel;
    });
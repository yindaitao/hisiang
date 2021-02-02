require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        FI_FinModelModel: "Views/Models/FI_FinModelModel",
        FI_FinModelViewModel: "Views/FI_FinModel/FI_FinModelViewModel"
    },
});
define(['Enumerator', 'FI_FinModelModel', 'FI_FinModelViewModel'],
    function (Enumerator, FI_FinModelModel, FI_FinModelViewModel) {
        var FI_FinModelListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "FI_FinModelListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myFI_FinModelModel = new FI_FinModelModel();

            //列表
            self.FI_FinModelListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.FI_FinModelList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.FI_FinModelListGridView.initializer({
                        objectName: "FI_FinModelListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.FI_FinModelListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.Conditions.push({ FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() });
                    self.FI_FinModelListGridView.dataLoading({
                        url: "api/V_FI_FinModel/GetRecords",
                        model: myFI_FinModelModel.FI_FinModel,
                        models: self.FI_FinModelList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                { FieldName: "CreateDate", type: "Descending" }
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
                app.FI_FinModelListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "FI_FinModel",
                        BusinessObjectType: FI_FinModelViewModel,
                        html: "Views/FI_FinModel/FI_FinModel.html",
                        Models: self.FI_FinModelList,
                        baseObject: value,
                        callback: function () {
                            self.FI_FinModelListGridView.refresh();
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
                    app.message("确认要作废此数据？", "YesNo", function (result) {
                        app.loading(true);
                        //获取选中行的 DocEntry
                        var FI_FinModel = self.FI_FinModelListGridView.selectedRow;
                        FI_FinModel.UIStatus("Delete");
                        Common.Utilities.ajax("/api/FI_FinModel/Save", ko.toJSON(FI_FinModel), function (response) {
                            if (response.RecordCount >= 1) {

                                //gridView 加载数据
                                self.FI_FinModelListGridView.dataLoading({
                                    url: "api/V_FI_FinModel/GetRecords",
                                    model: myFI_FinModelModel.FI_FinModel,
                                    models: self.FI_FinModelList,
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
                        BusinessObjectName: "FI_FinModel",
                        BusinessObjectType: FI_FinModelViewModel,
                        html: "Views/FI_FinModel/FI_FinModel.html",
                        Method: "New",//New And Search
                        Models: self.FI_FinModelList,
                        baseObject: null,
                        callback: function () {
                            self.FI_FinModelListGridView.refresh();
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
                    self.FI_FinModelListGridView.dataLoading({
                        url: "api/V_FI_FinModel/GetRecords",
                        model: myFI_FinModelModel.FI_FinModel,
                        models: self.FI_FinModelList,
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
                    self.FI_FinModelListGridView.dataLoading({
                        url: "api/V_FI_FinModel/GetRecords",
                        model: myFI_FinModelModel.FI_FinModel,
                        models: self.FI_FinModelList,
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
                    var data = ko.toJS(self.FI_FinModelList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return FI_FinModelListViewModel;
    });
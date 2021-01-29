require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        WeekPublicationModel: "Views/Models/WeekPublicationModel",
        WeekPublicationViewModel: "Views/WeekPublication/WeekPublicationViewModel",
    },
});
define(['Enumerator', 'WeekPublicationModel', 'WeekPublicationViewModel'],
    function (Enumerator, WeekPublicationModel, WeekPublicationViewModel) {
        var WeekPublicationListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "WeekPublicationListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myWeekPublicationModel = new WeekPublicationModel();

            //列表
            self.WeekPublicationListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.WeekPublicationList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.WeekPublicationListGridView.initializer({
                        objectName: "WeekPublicationListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 15,
                    });

                    //gridView 加载数据
                    self.WeekPublicationListGridView.dataLoading({
                        url: "api/WeekPublication/GetRecords",
                        model: myWeekPublicationModel.WeekPublication,
                        models: self.WeekPublicationList,
                        data: {
                            LoadChildren: "NoLoad",
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.WeekPublicationListGridView.loading();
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
                app.WeekPublicationListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "WeekPublication",
                        BusinessObjectType: WeekPublicationViewModel,
                        html: "Views/WeekPublication/WeekPublication.html",
                        baseObject: value,
                        callback: function () {
                            self.WeekPublicationListGridView.refresh();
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
                    var WeekPublication = self.WeekPublicationListGridView.selectedRow;

                    if (WeekPublication.Closed() === 'Yes') {
                        app.message("已关闭问题不能刪除");
                        return false;
                    }
                    WeekPublication.UIStatus("Delete");
                    Common.Utilities.ajax("/api/WeekPublication/Save", ko.toJSON(WeekPublication), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.WeekPublicationListGridView.dataLoading({
                                url: "api/WeekPublication/GetRecords",
                                model: myWeekPublicationModel.WeekPublication,
                                models: self.WeekPublicationList,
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
                        BusinessObjectName: "WeekPublication",
                        BusinessObjectType: WeekPublicationViewModel,
                        html: "Views/WeekPublication/WeekPublication.html",
                        Method: "New",//New And Search
                        Models: self.WeekPublicationList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }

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
                    self.WeekPublicationListGridView.dataLoading({
                        url: "api/WeekPublication/GetRecords",
                        model: myWeekPublicationModel.WeekPublication,
                        models: self.WeekPublicationList,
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
                    self.WeekPublicationListGridView.dataLoading({
                        url: "api/WeekPublication/GetRecords",
                        model: myWeekPublicationModel.WeekPublication,
                        models: self.WeekPublicationList,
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
                    var data = ko.toJS(self.WeekPublicationList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return WeekPublicationListViewModel;
    });
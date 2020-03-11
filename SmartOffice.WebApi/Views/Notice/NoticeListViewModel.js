require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        NoticeModel: "Views/Models/NoticeModel",
        NoticeViewModel: "Views/Notice/NoticeViewModel",
        checkNoticeViewModel: "Views/Notice/checkNoticeViewModel"
    }
});
define(['Enumerator', 'NoticeModel', 'NoticeViewModel','checkNoticeViewModel'],
    function (Enumerator, NoticeModel, NoticeViewModel, checkNoticeViewModel) {
        var NoticeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "NoticeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myNoticeModel = new NoticeModel();

            //列表
            self.NoticeListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.NoticeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            
            self.initialize = function () {
                try {
                    //self.newEvent();
                    //gridView 初始化
                    self.NoticeListGridView.initializer({
                        objectName: "NoticeListGridView",
                        tableId: self.modelId + "-gridview"
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.NoticeListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.NoticeListGridView.dataLoading({
                        url: "api/Notice/GetRecords",
                        model: myNoticeModel.Notice,
                        models: self.NoticeList,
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
                        BusinessObjectName: "Notice",
                        BusinessObjectType: NoticeViewModel,
                        html: "Views/Notice/Notice.html",
                        Method: "New",//New And Search
                        Models: self.NoticeList,
                        baseObject: null,
                        callback: function () {
                            self.NoticeListGridView.refresh();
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
                    var Notice = self.NoticeListGridView.selectedRow;
                    Notice.UIStatus("Delete");
                    Common.Utilities.ajax("/api/Notice/Save", ko.toJSON(Notice), function (response) {
                        if (response.RecordCount >= 1) {

                            //gridView 加载数据
                            self.NoticeListGridView.dataLoading({
                                url: "api/Notice/GetRecords",
                                model: myNoticeModel.Notice,
                                models: self.NoticeList,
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
                console.log(app);
                var args = {
                    modelId: options.modelId
                };
                app.NoticeListClose(args);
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
                    self.NoticeListGridView.dataLoading({
                        url: "api/Notice/GetRecords",
                        model: myNoticeModel.Notice,
                        models: self.NoticeList,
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
                    self.NoticeListGridView.dataLoading({
                        url: "api/Notice/GetRecords",
                        model: myNoticeModel.Notice,
                        models: self.NoticeList,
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
                    var data = ko.toJS(self.NoticeList());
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
                        BusinessObjectName: "Notice",
                        BusinessObjectType: checkNoticeViewModel,
                        html: "Views/Notice/checkNotice.html",
                        Models: self.NoticeList,
                        baseObject: line
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return NoticeListViewModel;
    });
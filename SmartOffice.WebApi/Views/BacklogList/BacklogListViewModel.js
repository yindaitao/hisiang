require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BacklogModel: "Views/Models/BacklogModel",
        ExpendRequestViewModel: "Views/ExpendRequest/ExpendRequestViewModel",
        ReimbursementRequestViewModel: "Views/ReimbursementRequest/ReimbursementRequestViewModel",
        BorrowRequestViewModel: 'Views/BorrowRequest/BorrowRequestViewModel',

        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel",
        ExpendRequestModel: "Views/Models/ExpendRequestModel",
        BorrowRequestModel: "Views/Models/BorrowRequestModel"
    }
});
define(['Enumerator', 'BacklogModel', 'ExpendRequestViewModel', 'ReimbursementRequestViewModel', 'BorrowRequestViewModel', 'ReimbursementRequestModel', 'ExpendRequestModel', 'BorrowRequestModel'],
    function (Enumerator, BacklogModel, ExpendRequestViewModel, ReimbursementRequestViewModel, BorrowRequestViewModel, ReimbursementRequestModel, ExpendRequestModel, BorrowRequestModel) {
        var BacklogListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BacklogListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBlacklogModel = new BacklogModel();

            //列表
            self.BacklogListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BacklogList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.BacklogListGridView.initializer({
                        objectName: "BacklogListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100
                    });

                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecords",
                        model: myBlacklogModel.Backlog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad"
                        }
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BacklogListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    //TODO
                    //app.loading(false);
                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.BacklogListClose(args);
            };
            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    //ToDo
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;

                    //gridView 加载数据
                    self.BacklogListGridView.dataLoading({
                        url: "api/Backlog/GetRecords",
                        model: myBlacklogModel.Blacklog,
                        models: self.BacklogList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };
            //打开详情
            self.openDetail = function (value) {
                try {
                    //ToDo
                    app.loading(true);
                    var args = {};
                    switch (value.BaseType()) {
                        case "LeaveRequest":
                            break;
                        case "ReimbursementRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ReimbursementRequest",
                                BusinessObjectType: ReimbursementRequestViewModel,
                                html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "BorrowRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "BorrowRequest",
                                BusinessObjectType: BorrowRequestViewModel,
                                html: "Views/BorrowRequest/BorrowRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        case "ExpendRequest":
                            args = {
                                app: app,
                                Method: "Search",
                                BusinessObjectName: "ExpendRequest",
                                BusinessObjectType: ExtendRequestViewModel,
                                html: "Views/ExpendRequest/ExpendRequest.html",
                                Models: self.BacklogList,
                                baseObject: value
                            };
                            break;
                        default:
                    }
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return BacklogListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ExpendRequestModel: "Views/Models/ExpendRequestModel",
        ExpendRequestViewModel: "Views/ExpendRequest/ExpendRequestViewModel",
    },
});
define(['Enumerator', 'ExpendRequestModel', 'ExpendRequestViewModel'],
    function (Enumerator, ExpendRequestModel, ExpendRequestViewModel) {
        var ExpendRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ExpendRequestListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myExpendRequestModel = new ExpendRequestModel();

            //列表
            self.ExpendRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ExpendRequestList = ko.observableArray();


            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ExpendRequestListGridView.initializer({
                        objectName: "ExpendRequestListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ExpendRequestListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    console.log(app.user.userId());
                    //gridView 加载数据
                    self.ExpendRequestListGridView.dataLoading({
                        url: "api/ExpendRequest/GetRecords",
                        model: myExpendRequestModel.ExpendRequest,
                        models: self.ExpendRequestList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [{
                                FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId()
                            }],//self.Conditions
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
                app.ExpendRequestListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ExpendRequest",
                        BusinessObjectType: ExpendRequestViewModel,
                        html: "Views/ExpendRequest/ExpendRequest.html",
                        Models: self.ExpendRequestList,
                        baseObject: value,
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
                    var sy = self.ExpendRequestListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.ExpendRequestListGridView.selectedRow.DocEntry();
                    //根据选中行的 DocEntry 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry },
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        },
                    };

                    Common.Utilities.ajax("/api/ExpendRequest/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var ExpendRequest = response.data[0];

                            ExpendRequest.Closed = "Yes";
                            ExpendRequest.Canceled = "Yes";
                            ExpendRequest.UIStatus = "Delete";
                            Common.Utilities.ajax("/api/ExpendRequest/Save", ko.toJSON(ExpendRequest), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.ExpendRequestListGridView.dataLoading({
                                        url: "api/ExpendRequest/GetRecords",
                                        model: myExpendRequestModel.ExpendRequest,
                                        models: self.ExpendRequestList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: self.Conditions,
                                            Sorts: [
                                                { FieldName: "DocEntry", type: "Descending" }
                                            ]
                                        },
                                    });
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                app.message(e);
                            });
                        }
                    }, function (error) {
                        throw error;
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //保存事件
            self.saveEvent = function () { }

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "ExpendRequest",
                        BusinessObjectType: ExpendRequestViewModel,
                        html: "Views/ExpendRequest/ExpendRequest.html",
                        Method: "New",//New And Search
                        Models: self.ExpendRequestList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    if (Common.Utilities.isEmpty(columnName) || Common.Utilities.isEmpty(fieldValue)) {
                        return;
                    }
                    var fieldName = columnName.Code;


                    //gridView 加载数据
                    self.ExpendRequestListGridView.dataLoading({
                        url: "api/ExpendRequest/GetRecords",
                        model: myExpendRequestModel.ExpendRequest,
                        models: self.ExpendRequestList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" }
                            ]
                        },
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
                    self.ExpendRequestListGridView.dataLoading({
                        url: "api/ExpendRequest/GetRecords",
                        model: myExpendRequestModel.ExpendRequest,
                        models: self.ExpendRequestList,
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

            //根据指定的对象类型和对象内容，打开指定的单据
            var openDocument = function (app, BusinessOrderType, baseObject) {
                var registerModelId = app.newGuid(BusinessOrderType);
                //注册业务模块
                app.register({
                    modelId: registerModelId,
                    modelType: BusinessOrderType,//name
                    htmlURL: "Views/" + BusinessOrderType + BusinessOrderType + ".html",
                    factory: require(BusinessOrderType),
                    initialize: function (mySelf) {
                        mySelf.initialize();
                    },
                });
                var args = {
                    modelId: registerModelId,
                    Method: "Search",//New And Search
                    BaseObject: baseObject,
                }
                app["navigateTo" + BusinessOrderType](args);
            }

            //双击行显示对应的来源单据
            self.sourceOrderdblClick = function (data, event) {
                self.openOrder(data);

            }

            //双击行显示对应的资金主数据
            self.statementdblClick = function (data, event) {
                self.openOrder(data)
            }

            self.openOrder = function (line) {
                var BusinessOrderType = line.BaseType();
                var args = { DocEntry: line.BaseEntry };
                if (BusinessOrderType === "ExpendRequest") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ExpendRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return ExpendRequestListViewModel;
    });
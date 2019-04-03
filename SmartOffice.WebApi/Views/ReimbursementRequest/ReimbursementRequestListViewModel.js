require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ReimbursementRequestModel: "Views/Models/ReimbursementRequestModel",
        ReimbursementRequestViewModel: "Views/ReimbursementRequest/ReimbursementRequestViewModel",
    },
});
define(['Enumerator', 'ReimbursementRequestModel', 'ReimbursementRequestViewModel'],
    function (Enumerator, ReimbursementRequestModel, ReimbursementRequestViewModel) {
        var ReimbursementRequestListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ReimbursementRequestListInfo";

            //模块Id
            self.modelId = options.modelId;
            
            //Model
            var myReimbursementRequestModel = new ReimbursementRequestModel();

            //列表
            self.ReimbursementRequestListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ReimbursementRequestList = ko.observableArray();
            

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ReimbursementRequestListGridView.initializer({
                        objectName: "ReimbursementRequestListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ReimbursementRequestListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.ReimbursementRequestListGridView.dataLoading({
                        url: "api/ReimbursementRequest/GetReimbursementRequests",
                        model: myReimbursementRequestModel.ReimbursementRequest,
                        models: self.ReimbursementRequestList,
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
                app.ReimbursementRequestListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "ReimbursementRequest",
                        BusinessObjectType: ReimbursementRequestViewModel,
                        html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                        Models: self.ReimbursementRequestList,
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
                    var sy = self.ReimbursementRequestListGridView.selectedRow;
                    if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                        app.message("单据已提交 不允许作废！");
                        return;
                    }
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.ReimbursementRequestListGridView.selectedRow.DocEntry();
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

                    Common.Utilities.ajax("/api/ReimbursementRequest/GetReimbursementRequests", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var ReimbursementRequest = response.data[0];

                            ReimbursementRequest.Closed = "Yes";
                            ReimbursementRequest.Canceled = "Yes"

                            Common.Utilities.ajax("/api/ReimbursementRequest/Save", ko.toJSON(ReimbursementRequest), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.ReimbursementRequestListGridView.dataLoading({
                                        url: "api/ReimbursementRequest/GetReimbursementRequests",
                                        model: myReimbursementRequestModel.ReimbursementRequest,
                                        models: self.ReimbursementRequestList,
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
                        BusinessObjectName: "ReimbursementRequest",
                        BusinessObjectType: ReimbursementRequestViewModel,
                        html: "Views/ReimbursementRequest/ReimbursementRequest.html",
                        Method: "New",//New And Search
                        Models: self.ReimbursementRequestList,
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
                    //var fieldName = columnName.Code;
                    console.log(1)
                    var Conditions = self.Conditions;
                    var selectedBPCode = self.ReimbursementRequestLists.selectedBPCode();
                    var BeginCreateDate = self.ReimbursementRequestLists.BeginCreateDate();
                    var EndCreateDate = self.ReimbursementRequestLists.EndCreateDate();

                    if (Common.Utilities.isEmpty(selectedBPCode) === false) {
                        var thisCond = {
                            FieldName: "BPCode", Operation: "CONTAIN", ConditionValue: selectedBPCode
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisCond);
                    }

                    if (Common.Utilities.isEmpty(BeginCreateDate) === false) {
                        var thisConds = {
                            FieldName: "CreateDate", Operation: "GRATER_THAN", ConditionValue: BeginCreateDate + " 00:00:00"
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisConds);
                    }
                    if (Common.Utilities.isEmpty(EndCreateDate) === false) {
                        var thisConds = {
                            FieldName: "CreateDate", Operation: "LESS_THAN", ConditionValue: EndCreateDate + " 23:59:59"
                        };
                        Conditions = Common.Utilities.ConnectConditions(Conditions, thisConds);
                    }

                    //gridView 加载数据
                    self.ReimbursementRequestListGridView.dataLoading({
                        url: "api/ReimbursementRequest/GetReimbursementRequests",
                        model: myReimbursementRequestModel.ReimbursementRequest,
                        models: self.ReimbursementRequestList,
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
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
                    self.ReimbursementRequestListGridView.dataLoading({
                        url: "api/ReimbursementRequest/GetReimbursementRequests",
                        model: myReimbursementRequestModel.ReimbursementRequest,
                        models: self.ReimbursementRequestList,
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
                if (BusinessOrderType === "ReimbursementRequest") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.ReimbursementRequestList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }
        

        }
        return ReimbursementRequestListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        BusinessPartnerModel: "Views/Models/BusinessPartnerModel",
        BusinessPartnerViewModel: "Views/BusinessPartner/BusinessPartnerViewModel"
    },
});
define(['Enumerator', 'BusinessPartnerModel', 'BusinessPartnerViewModel'],
    function (Enumerator, BusinessPartnerModel, BusinessPartnerViewModel) {
        var BusinessPartnerListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "BusinessPartnerListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myBusinessPartnerModel = new BusinessPartnerModel();

            //列表
            self.BusinessPartnerListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.BusinessPartnerList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                { FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" },
                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                //{ FieldName: "CompanyId", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.BusinessPartnerListGridView.initializer({
                        objectName: "BusinessPartnerListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.BusinessPartnerListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.BusinessPartnerListGridView.dataLoading({
                        url: "api/BusinessPartner/GetRecords",
                        model: myBusinessPartnerModel.BusinessPartner,
                        models: self.BusinessPartnerList,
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
                app.BusinessPartnerClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "BusinessPartner",
                        BusinessObjectType: BusinessPartnerViewModel,
                        html: "Views/BusinessPartner/BusinessPartner.html",
                        Models: self.BusinessPartnerList,
                        baseObject: value,
                        callback: function () {
                            self.BusinessPartnerListGridView.refresh();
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
                    var sy = self.BusinessPartnerListGridView.selectedRow;
                    //if (sy.Approve() == "Yes" && sy.ApproveStatus() !== "Rejected") {
                    //    app.message("单据已提交 不允许作废！");
                    //    return;
                    //}
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var docEntry = self.BusinessPartnerListGridView.selectedRow.DocEntry();
                    //根据选中行的 DocEntry 获取数据
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            Conditions: [
                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: docEntry, Relationship: "AND" }
                            ],
                            Sorts: [
                                { FieldName: "DocEntry", type: "Descending" }
                            ]
                        }
                    };

                    Common.Utilities.ajax("/api/BusinessPartner/GetRecords", JSON.stringify(criteria), function (response) {
                        if (response.RecordCount >= 1) {

                            var BusinessPartner = response.data[0];

                            BusinessPartner.Closed = "Yes";
                            BusinessPartner.Canceled = "Yes";
                            BusinessPartner.DocStatus = "Close";
                            BusinessPartner.UIStatus = "Delete";
                            ko.utils.arrayForEach(BusinessPartner.BusinessPartnerLines, function (item, index) {
                                item.Activated = "No";
                                item.Canceled = "Yes";
                                item.Closed = "Yes";
                                item.UIStatus = "Delete";
                            });

                            Common.Utilities.ajax("/api/BusinessPartner/Add", ko.toJSON(BusinessPartner), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.BusinessPartnerListGridView.dataLoading({
                                        url: "api/BusinessPartner/GetRecords",
                                        model: myBusinessPartnerModel.BusinessPartner,
                                        models: self.BusinessPartnerList,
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
                        else {
                            app.message("删除失败");
                            app.loading(false);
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
                        BusinessObjectName: "BusinessPartner",
                        BusinessObjectType: BusinessPartnerViewModel,
                        html: "Views/BusinessPartner/BusinessPartner.html",
                        Method: "New",//New And Search
                        Models: self.BusinessPartnerList,
                        baseObject: null,
                        callback: function () {
                            self.BusinessPartnerListGridView.refresh();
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
                    self.BusinessPartnerListGridView.dataLoading({
                        url: "api/BusinessPartner/GetBusinessPartners",
                        model: myBusinessPartnerModel.BusinessPartner,
                        models: self.BusinessPartnerList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            //Sorts: [
                            //    { FieldName: "DocEntry", type: "Descending" }
                            //]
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
                    self.BusinessPartnerListGridView.dataLoading({
                        url: "api/BusinessPartner/GetBusinessPartners",
                        model: myBusinessPartnerModel.BusinessPartner,
                        models: self.BusinessPartnerList,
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
                if (BusinessOrderType === "BusinessPartner") {
                    args = { DocEntry: line.BaseEntry }
                }
                self.openDocument(app, BusinessOrderType, args);
            }

            //导出
            self.exportEvent = function () {
                try {
                    /* get array of arrays */
                    var data = ko.toJS(self.BusinessPartnerList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return BusinessPartnerListViewModel;
    });
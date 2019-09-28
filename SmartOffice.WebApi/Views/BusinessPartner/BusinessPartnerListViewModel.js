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
            self.Conditions = [];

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
                    app.loading(true);
                    //获取选中行的 DocEntry
                    var BusinessPartner = self.BusinessPartnerListGridView.selectedRow;

                    BusinessPartner.UIStatus = "Delete";
                    Common.Utilities.ajax("/api/BusinessPartner/Save", ko.toJSON(BusinessPartner), function (response) {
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
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PurchaseOrderModel: "Views/Models/PurchaseOrderModel",
        PurchaseOrderViewModel: "Views/PurchaseOrder/PurchaseOrderViewModel"
    },
});
define(['Enumerator', 'PurchaseOrderModel', 'PurchaseOrderViewModel'],
    function (Enumerator, PurchaseOrderModel, PurchaseOrderViewModel) {
        var PurchaseOrderListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "PurchaseOrderListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myPurchaseOrderModel = new PurchaseOrderModel();

            //列表
            self.PurchaseOrderListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.PurchaseOrderList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.PurchaseOrderListGridView.initializer({
                        objectName: "PurchaseOrderListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PurchaseOrderListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.PurchaseOrderListGridView.dataLoading({
                        url: "api/PurchaseOrder/GetRecords",
                        model: myPurchaseOrderModel.PurchaseOrder,
                        models: self.PurchaseOrderList,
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
                app.PurchaseOrderListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    var method = value === null ? "New" : "Search";
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "PurchaseOrder",
                        BusinessObjectType: PurchaseOrderViewModel,
                        html: "Views/PurchaseOrder/PurchaseOrder.html",
                        Method: method,//New And Search
                        Models: self.PurchaseOrderList,
                        baseObject: value,
                        callback: function () {
                            self.PurchaseOrderListGridView.refresh();
                        }
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "PurchaseOrder",
                        BusinessObjectType: PurchaseOrderViewModel,
                        html: "Views/PurchaseOrder/PurchaseOrder.html",
                        Method: "New",//New And Search
                        Models: self.PurchaseOrderList,
                        baseObject: null,
                        callback: function () {
                            self.PurchaseOrderListGridView.refresh();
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
                    self.Conditions = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }

                        conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                    }
                    ko.utils.arrayForEach(conds, function (item, index) {
                        self.Conditions.push(item);
                    });

                    //gridView 加载数据
                    self.PurchaseOrderListGridView.dataLoading({
                        url: "api/PurchaseOrder/GetRecords",
                        model: myPurchaseOrderModel.PurchaseOrder,
                        models: self.PurchaseOrderList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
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
                    self.PurchaseOrderListGridView.dataLoading({
                        url: "api/PurchaseOrder/GetRecords",
                        model: myPurchaseOrderModel.PurchaseOrder,
                        models: self.PurchaseOrderList,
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
                    var data = ko.toJS(self.PurchaseOrderList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

        }
        return PurchaseOrderListViewModel;
    });
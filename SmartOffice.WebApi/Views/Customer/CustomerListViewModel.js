require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        CustomerModel: "Views/Models/CustomerModel",
        CustomerViewModel: "Views/Customer/CustomerViewModel"
    },
});
define(['Enumerator', 'CustomerModel', 'CustomerViewModel'],
    function (Enumerator, CustomerModel, CustomerViewModel) {
        var CustomerListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "CustomerListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myCustomerModel = new CustomerModel();

            //列表
            self.CustomerListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.CustomerList = ko.observableArray();

            self.NoSales = ko.observable('No');
            self.HasSales = ko.observable('Yes');

            self.MyCust = ko.observable('No');
            self.NoCommunicate = ko.observable('No');

            self.customerName = ko.observable();

            //通用查询条件
            if (!options.baseObject) {
                self.Conditions = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                ];
            } else {
                self.Conditions = [
                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                    { FieldName: "IsContract", Operation: "EQUAL", ConditionValue: options.baseObject.IsContract(), Relationship: "AND" }
                ];
            }
            self.ImportTemplatePath = ko.observable();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.CustomerListGridView.initializer({
                        objectName: "CustomerListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.CustomerListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.CustomerListGridView.dataLoading({
                        url: "api/Customer/GetRecords",
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                { FieldName: "UpdateDate", type: "Descending" },
                                //{ FieldName: "CreateDate", type: "Descending" }
                            ]

                        },
                    });

                    self.ImportTemplatePath(Common.BusinessLogic.donwloadFilePath('客户信息导入模板'));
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

                if (options.modelType === "CustomerOKList") {
                    app.CustomerOKListClose(args);
                } else {
                    app.CustomerListClose(args);

                }
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Customer",
                        BusinessObjectType: CustomerViewModel,
                        html: "Views/Customer/Customer.html",
                        Models: self.CustomerList,
                        baseObject: value,
                        callback: function () {
                            self.CustomerListGridView.refresh();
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
                    app.message("请确认是否要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            //获取选中行的 DocEntry
                            var Customer = self.CustomerListGridView.selectedRow;
                            Customer.UIStatus("Delete");
                            Common.Utilities.ajax("/api/Customer/Save", ko.toJSON(Customer), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.CustomerListGridView.dataLoading({
                                        url: "api/Customer/GetRecords",
                                        model: myCustomerModel.Customer,
                                        models: self.CustomerList,
                                        data: {
                                            LoadChildren: "NoLoad",
                                            Conditions: self.Conditions,
                                            Sorts: [
                                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                                { FieldName: "UpdateDate", type: "Descending" },
                                                //{ FieldName: "CreateDate", type: "Descending" }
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
                        BusinessObjectName: "Customer",
                        BusinessObjectType: CustomerViewModel,
                        html: "Views/Customer/Customer.html",
                        Method: "New",//New And Search
                        Models: self.CustomerList,
                        baseObject: null,
                        callback: function () {
                            self.CustomerListGridView.refresh();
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
                    self.CustomerListGridView.dataLoading({
                        url: "api/Customer/GetRecords",
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            Sorts: [
                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                { FieldName: "UpdateDate", type: "Descending" },
                                //{ FieldName: "CreateDate", type: "Descending" }
                            ]
                        }
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            var getGrater7Day = function () {
                var d = new Date();
                d = d.setDate(d.getDate() - 7);
                var dd = new Date(d);
                return dd.format("yyyy-MM-dd");
            }

            self.SearchCustomerEvent = function (arg, event) {
                try {
                    var conds = [];
                    var url = "api/Customer/GetRecords";
                    conds.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                    if (self.NoSales() === 'Yes' && self.HasSales() === 'No') {
                        //公海
                        url = "api/Customer/GetVRecords_NoAu";
                        conds.push({ FieldName: "OwnerId", Operation: "IS_NULL", ConditionValue: "", Relationship: "AND" });
                        conds.push({ BracketOpenNum: 1, FieldName: "CustName", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "CntPerson", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "Tel", Operation: "CONTAIN", ConditionValue: self.customerName(), BracketCloseNum: 1, Relationship: "AND" });
                    }
                    if (self.NoSales() === 'Yes' && self.HasSales() === 'Yes') {
                        //公海、销售OR
                        conds.push({ BracketOpenNum: 2, FieldName: "OwnerId", Operation: "NOT_NULL", ConditionValue: "", Relationship: "AND" });

                        conds.push({ BracketOpenNum: 1, FieldName: "CustName", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "CntPerson", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "Tel", Operation: "CONTAIN", ConditionValue: self.customerName(), BracketCloseNum: 2, Relationship: "AND" });
                        conds.push({ BracketOpenNum: 1, FieldName: "OwnerId", Operation: "IS_NULL", ConditionValue: "", Relationship: "AND" });

                        conds.push({ BracketOpenNum: 1, FieldName: "CustName", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "CntPerson", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "Tel", Operation: "CONTAIN", ConditionValue: self.customerName(), BracketCloseNum: 3, Relationship: "AND" });
                    }
                    if (self.NoSales() === 'No' && self.HasSales() === 'Yes') {
                        //销售
                        conds.push({ FieldName: "OwnerId", Operation: "NOT_NULL", ConditionValue: "", Relationship: "AND" });
                        conds.push({ BracketOpenNum: 1, FieldName: "CustName", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "CntPerson", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "Tel", Operation: "CONTAIN", ConditionValue: self.customerName(), BracketCloseNum: 1, Relationship: "AND" });
                    }
                    if (self.NoSales() === 'No' && self.HasSales() === 'No') {
                        conds.push({ BracketOpenNum: 1, FieldName: "CustName", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "CntPerson", Operation: "CONTAIN", ConditionValue: self.customerName(), Relationship: "OR" });
                        conds.push({ FieldName: "Tel", Operation: "CONTAIN", ConditionValue: self.customerName(), BracketCloseNum: 1, Relationship: "AND" });
                    }
                    if (self.MyCust() === 'Yes') {
                        conds.push({ BracketOpenNum: 1, FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR" });
                        conds.push({ FieldName: "OwnerId", Operation: "EQUAL", ConditionValue: app.user.userId(), BracketCloseNum: 1, Relationship: "AND" });
                    }
                    if (self.NoCommunicate() === 'Yes') {
                        //conds.push({ BracketOpenNum: 1, FieldName: "CreatorId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "OR" });
                        conds.push({ FieldName: "UpdateDate", Operation: "LESS_EQUAL", ConditionValue: getGrater7Day(), Relationship: "AND" });
                    }

                    //gridView 加载数据
                    self.CustomerListGridView.dataLoading({
                        url: url,
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds,
                            Sorts: [
                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                { FieldName: "UpdateDate", type: "Descending" },
                                //{ FieldName: "CreateDate", type: "Descending" }
                            ]
                        }
                    });
                    return true;
                } catch (e) {
                    app.message(e);
                }
            }


            //advancedSearchEvent
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.CustomerListGridView.dataLoading({
                        url: "api/Customer/GetRecords",
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            Sorts: [
                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                { FieldName: "UpdateDate", type: "Descending" },
                                //{ FieldName: "CreateDate", type: "Descending" }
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
                    var data = ko.toJS(self.CustomerList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //导入成功事件            
            self.ImportSuccessEvent = function (file, value) {
                if (file.RecordCount > 0) {
                    toastr.success("导入成功");

                    //gridView 加载数据
                    self.CustomerListGridView.dataLoading({
                        url: "api/Customer/GetRecords",
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: self.Conditions,
                            Sorts: [
                                //{ FieldName: "Case When T0.CreateDate >= ISNULL(T0.UpdateDate,T0.CreateDate) Then T0.CreateDate Else T0.UpdateDate End Desc", type: "SelfType" }
                                { FieldName: "UpdateDate", type: "Descending" },
                                //{ FieldName: "CreateDate", type: "Descending" }
                            ]

                        },
                    });

                } else {
                    toastr.error(file.data);
                }
            };


        }
        return CustomerListViewModel;
    });
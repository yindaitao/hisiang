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

            ////业务Model
            //var myModel = new ContactModel();

            //列表
            self.CustomerListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.CustomerList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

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
                    //self.CustomerListGridView.dataLoading({
                    //    url: "api/Customer/GetRecords",
                    //    model: myCustomerModel.Customer,
                    //    models: self.CustomerList,
                    //    data: {
                    //        LoadChildren: "NoLoad",
                    //        Conditions: self.Conditions
                    //    },
                    //});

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
                app.CustomerWithListClose(args);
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
                    self.CustomerListGridView.dataLoading({
                        url: "api/Customer/GetRecords",
                        model: myCustomerModel.Customer,
                        models: self.CustomerList,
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
                    var data = ko.toJS(self.CustomerList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //添加指派人
            self.ContactNewWithEvent = function () {
                try {
                    var line = self.CustomerListGridView.selectedRow;
                    if (Common.Utilities.isEmpty(line)) {
                        app.message("未选中任何行");
                        return;
                    }
                    var conds = [
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() }
                    ];
  
                    var args = {
                        url: "api/User/GetUsers",
                        isSingle: true,
                        title: "指派",
                        searchField: "名称",
                        primaryKey: "UserName",
                        init: {
                            fields: [
                                { name: "UserId", description: "编码", width: 100 },
                                { name: "UserName", description: "名称", width: 250 }

                            ]
                        },
                        model: function (entity) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.UserId = ko.observable(entity.UserId);
                            myself.UserName = ko.observable(entity.UserName);

                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        selectedCallBack: function (selectedData) {
                            //obj.OwnerId(selectedData.UserId);
                            //obj.Owner(selectedData.UserName);
                            var line = self.CustomerListGridView.selectedRow;
                            line.Owner(selectedData.UserName);
                            line.OwnerId(selectedData.UserId);
                            line.AssignDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                            Common.Utilities.ajax("api/Customer/Save", ko.toJSON(line),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        
                                        Common.Utilities.InitNewObject(myCustomerModel.Customer, response.data, line);
                                        line.UIStatus("Modify");
                                        if (options.Method === "Search") {
                                            self.isSave(false);
                                            app.loading(false);
                                        }
                                        else {
                                            //options.Models.splice(0, 0, new myCustomerModel.Customer(response.data));
                                            //self.isSave(false);
                                        }
                                        toastr.success('保存成功!');
                                        app.loading(false);
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        app.message(response.data);
                                    }
                                },
                                //执行错误
                                function (e) {
                                    app.message(e);
                                }
                            );

                        },
                        noSelectedValueCallBack: function () {
                            if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                //obj.OwnerId(null);
                                //obj.Owner(null);
                            }
                        }
                    };

                    Common.ChooseFormList.show(app, args);

                } catch (e) {
                    app.message(e);
                }
            }
        }
        return CustomerListViewModel;
    });
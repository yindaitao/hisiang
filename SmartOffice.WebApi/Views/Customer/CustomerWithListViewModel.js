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

            /*=========================================================*/

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    if (Common.Utilities.isEmpty(fieldValue)) {
                        app.message("请输入查询的条件");
                        return;
                    }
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
                    if (self.selectedList().length <= 0) {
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
                            var list = ko.observableArray([]);
                            self.selectedList().forEach(function (line) {
                                //var line = self.CustomerListGridView.selectedRow;
                                line.Owner(selectedData.UserName);
                                line.OwnerId(selectedData.UserId);
                                line.AssignDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                list.push(line);
                            });


                            Common.Utilities.ajax("api/Customer/SaveList", ko.toJSON(list),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        self.CustomerListGridView.refresh();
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


            //全选及打印事件
            {
                self.AllSelectedCheckbox = ko.observable("No");
                self.selectedList = ko.observableArray();

                //全选操作
                self.allSelectedEvent = function (obj, element, context) {
                    try {
                        if (self.AllSelectedCheckbox() === "Yes") {
                            for (var i in self.CustomerList()) {
                                var line = self.CustomerList()[i];
                                if (line.Choosed() !== "Yes") {
                                    line.Choosed("Yes");
                                    self.selectedList.push(line);
                                }
                            }
                        } else {
                            for (var i in self.selectedList()) {
                                var line = self.selectedList()[i];
                                line.Choosed("No");
                            }
                            self.selectedList([]);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

                //行选择操作
                self.selectedEvent = function (line, element, context) {
                    try {
                        if (line.Choosed() === "Yes") {
                            self.selectedList.push(line);
                        } else {
                            for (var i in self.selectedList()) {
                                var arg = self.selectedList()[i];
                                if (arg === line) {
                                    self.selectedList.remove(arg);
                                }
                            };
                        }
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

        }
        return CustomerListViewModel;
    });
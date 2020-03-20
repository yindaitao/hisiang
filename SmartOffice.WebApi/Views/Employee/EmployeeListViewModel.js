require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        EmployeeModel: "Views/Models/EmployeeModel",
        EmployeeViewModel: "Views/Employee/EmployeeViewModel"
    },
});
define(['Enumerator', 'EmployeeModel', 'EmployeeViewModel'],
    function (Enumerator, EmployeeModel, EmployeeViewModel) {
        var EmployeeListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "EmployeeListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myEmployeeModel = new EmployeeModel();

            //列表
            self.EmployeeListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.EmployeeList = ko.observableArray();

            //通用查询条件
            self.Conditions = [];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.EmployeeListGridView.initializer({
                        objectName: "EmployeeListGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.EmployeeListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.EmployeeListGridView.dataLoading({
                        url: "api/Employee/GetRecords",
                        model: myEmployeeModel.Employee,
                        models: self.EmployeeList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L" }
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
                app.EmployeeListClose(args);
            };


            //打开订单详情模块
            self.showDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Employee",
                        BusinessObjectType: EmployeeViewModel,
                        html: "Views/Employee/Employee.html",
                        Models: self.EmployeeList,
                        baseObject: value,
                        callback: function () {
                            self.EmployeeListGridView.refresh();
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
                    app.message("确定删除该员工信息吗？", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            //获取选中行的 DocEntry
                            var Employee = self.EmployeeListGridView.selectedRow;
                            Employee.UIStatus("Delete");
                            Common.Utilities.ajax("/api/Employee/Save", ko.toJSON(Employee), function (response) {
                                if (response.RecordCount >= 1) {

                                    //gridView 加载数据
                                    self.EmployeeListGridView.dataLoading({
                                        url: "api/Employee/GetRecords",
                                        model: myEmployeeModel.Employee,
                                        models: self.EmployeeList,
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
                        BusinessObjectName: "Employee",
                        BusinessObjectType: EmployeeViewModel,
                        html: "Views/Employee/Employee.html",
                        Method: "New",//New And Search
                        Models: self.EmployeeList,
                        baseObject: null,
                        callback: function () {
                            self.EmployeeListGridView.refresh();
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
                    self.EmployeeListGridView.dataLoading({
                        url: "api/Employee/GetRecords",
                        model: myEmployeeModel.Employee,
                        models: self.EmployeeList,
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
                    self.EmployeeListGridView.dataLoading({
                        url: "api/Employee/GetEmployees",
                        model: myEmployeeModel.Employee,
                        models: self.EmployeeList,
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
                    var data = ko.toJS(self.EmployeeList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }


        }
        return EmployeeListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalaryModel: "Views/Models/SalaryModel"
    }
});
define(['Enumerator', 'SalaryModel'],
    function (Enumerator, SalaryModel) {
        var SalaryDetailViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalaryInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new SalaryModel();

            //收款核销
            self.Salary = new myModel.Salary({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //列表
            self.SalaryLinesGridView = new MagicBox.GridView();

            //是否可编辑
            self.Disable = ko.observable(false);

            var flagData = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);


                    //gridView 初始化
                    {
                        //gridView
                        self.SalaryLinesGridView.initializer({
                            objectName: "SalaryLinesGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.SalaryLine,
                            models: self.Salary.SalaryLines,
                        });

                    }


                    //gridView 加载数据
                    dataloading(null);

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalaryLinesGridView.loading();
                        if (flagData() === true && State === false) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });
                    //判断是否可编辑
                    if (options.baseObject.IsApproved() === true) {
                        self.Disable(true);
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };

            var dataloading = function (value) {
                var employeeId = null;
                var year = null;
                var month = null;
                var SalaryType = ''
                if (value === null) {
                    employeeId = options.baseObject.EmployeeId();
                    year = options.baseObject.Year();
                    month = options.baseObject.Month();
                    SalaryType = options.baseObject.SalaryType();
                } else {
                    employeeId = value.EmployeeId;
                    year = value.Year;
                    month = value.Month;
                    SalaryType = value.SalaryType;
                }

                var criteria = {
                    type: options.Method,
                    Parameter: {
                        Conditions: [
                            { FieldName: "EmployeeId", Operation: "EQUAL", ConditionValue: employeeId, Relationship: "AND" },
                            { FieldName: "Year", Operation: "EQUAL", ConditionValue: year, Relationship: "AND" },
                            { FieldName: "Month", Operation: "EQUAL", ConditionValue: month, Relationship: "AND" }
                        ]
                    }
                };
                Common.Utilities.ajax("api/Salary/GetSalaryLines", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        ko.utils.arrayForEach(response.data, function (item, index) {
                            console.log("看书数据");
                            console.log(item);
                            console.log(index);
                            if (item.SalaryType === SalaryType.substr(0, 1)) {
                                Common.Utilities.InitNewObject(myModel.Salary, item, self.Salary);
                            }
                        });
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.SalaryDetailClose(args);
                        }
                    });
                }
                else {
                    app.SalaryDetailClose(args);
                }
            };

            //事件处理
            {

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        var handleDataList = [];

                        for (var i in self.Salary.SalaryLines()) {
                            var line = self.Salary.SalaryLines()[i];
                            if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                                handleDataList.push(line);
                            }
                        }
                        if (handleDataList.length > 0) {
                            Common.Utilities.ajax("api/Salary/Save", ko.toJSON(handleDataList),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        self.isSave(false);
                                        //gridView 加载数据
                                        dataloading(null);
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
                        }
                        if (self.Salary.UIStatus() === 'Modify') {
                            Common.Utilities.ajax("api/Salary/SaveMain", ko.toJSON(self.Salary),
                                //执行成功
                                function (response) {
                                    if (response.RecordCount >= 1) {
                                        self.isSave(false);
                                        //gridView 加载数据
                                        dataloading(null);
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
                        }
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
        };
        return SalaryDetailViewModel;
    });
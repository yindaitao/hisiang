require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator"
    }
});
define(['Enumerator'],
    function (Enumerator) {
        var EmpBaseSalaryViewModel = function (app, options) {
            var self = this;
            //模块Id
            self.modelId = options.modelId;

            ///列数组
            self.fields = ko.observableArray();

            //结果数组
            self.results = ko.observableArray();

            //标记修改项
            self.resultsEditFlag = ko.observable({});

            //记录修改选项
            self.EditOptions = ko.observableArray([]);

            //查询种类
            self.SearchType = ko.observableArray([
                { name: "姓名", id: "Username" },
                { name: "部门", id: "Organization" }
            ]);
            //记录选中选项
            self.selectedValue = ko.observable("");

            //查询关键字
            self.KeyValue = ko.observable("");

            //是否启用保存按钮
            self.isEnable = ko.observable(false);

            //列表
            self.EmpBaseSalaryGridView = new MagicBox.GridView();

            //薪酬方案类型
            self.selectedSalaryItemTypeValue = ko.observable("Salary");

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.EmpBaseSalaryGridView.initializer({
                        objectName: "EmpBaseSalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                    var obj = {
                        UserName: "",
                        Organization: "",
                        SalaryType: self.selectedSalaryItemTypeValue()
                    };

                    self.fields([]);
                    self.results([]);
                    //报表没有参数
                    var args = {
                        url: "api/Salary/GetEmpBaseSalaryRecords",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj),
                        isSynchronize: true,
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                app.loading(false);
                                self.EditOptions([]);
                            }
                        }
                    };

                    //self.EmpBaseSalaryGridView.dataLoading(args);
                } catch (e) {
                    app.message(e);
                }
            };
            //事件处理
            {
                //记录修改选项值
                self.InputChangeEvent = function (pIndex, cIndex, data, newValue) {
                    var isHave = false;
                    ko.utils.arrayForEach(self.EditOptions(), function (item, index) {
                        if (item.pIndex === pIndex && item.cIndex === cIndex) {
                            item.optValue = data;
                            isHave = true;
                        }
                    });
                    if (!isHave) {
                        self.EditOptions().push({ pIndex: pIndex, cIndex: cIndex, optName: newValue.Name, EmployeeId: self.results()[pIndex]['编号'], optValue: data });
                    }
                    $('#' + pIndex + newValue.Name).css("color", "red");//修改后变色
                    self.isEnable(true);
                };
                //验证是否修改
                self.IsEdit = function (pIndex, cIndex, data, newValue) {
                    var isHave = false;
                    ko.utils.arrayForEach(self.EditOptions(), function (item, index) {
                        if (item.pIndex === pIndex && item.cIndex === cIndex) {
                            isHave = true;
                        }
                    });
                    return isHave;
                };
                //保存
                self.save = function () {
                    app.loading(true);
                    if (self.EditOptions().length <= 0) {
                        toastr.error("无任何修改项");
                        return false;
                    }
                    //
                    try {
                        Common.Utilities.ajax("api/Salary/SaveEmpBaseSalarys", ko.toJSON(self.EditOptions()), function (response) {
                            if (response.RecordCount > 0) {
                                app.loading(false);
                                if (Common.Utilities.isEmpty(self.KeyValue())) {
                                    self.refresh();
                                }
                                else {
                                    self.search();
                                }
                                toastr.success('保存成功!');
                            }
                        }, function (error) {
                            self.EditOptions([]);
                            app.message(error.responseJSON.ExceptionMessage);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                    app.loading(false);
                };
                //查询按钮
                self.search = function () {
                    if (Common.Utilities.isEmpty(self.selectedValue())) {
                        toastr.error("请选择查询类别");
                        return false;
                    }
                    if (Common.Utilities.isEmpty(self.KeyValue())) {
                        toastr.error("请输入查询关键字");
                        return false;
                    }
                    var UserName = "", Organization = "";
                    if (self.selectedValue() === "Username") {
                        UserName = self.KeyValue();
                        Organization = "";
                    }
                    if (self.selectedValue() === "Organization") {
                        UserName = "";
                        Organization = self.KeyValue();
                    }
                    var obj = {
                        UserName: UserName,
                        Organization: Organization,
                        SalaryType: self.selectedSalaryItemTypeValue()
                    };
                    app.loading(true);
                    self.fields([]);
                    self.results([]);
                    //报表没有参数
                    var args = {
                        url: "api/Salary/GetEmpBaseSalaryRecords",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj),
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                app.loading(false);
                                self.EditOptions([]);
                            }
                        }
                    };
                    app.loading(true);
                    self.EmpBaseSalaryGridView.dataLoading(args);
                    self.isEnable(false);
                    //app.loading(false);
                    self.EditOptions([]);
                };

                //刷新按钮
                self.refresh = function () {
                    self.selectedValue("");
                    self.KeyValue("");
                    var obj = {
                        UserName: "",
                        Organization: "",
                        SalaryType: self.selectedSalaryItemTypeValue()
                    };
                    self.fields([]);
                    self.results([]);
                    //报表没有参数
                    var args = {
                        url: "api/Salary/GetEmpBaseSalaryRecords",
                        type: "POST",
                        dataType: "json",
                        contentType: "application/json",
                        data: JSON.stringify(obj),
                        dataLoadCompleted: {
                            state: "",
                            Callback: function (state, module) {
                                app.loading(false);
                                self.EditOptions([]);
                            }
                        }
                    };
                    self.EmpBaseSalaryGridView.dataLoading(args);
                    app.loading(true);
                    self.isEnable(false);
                    self.EditOptions([]);
                };
            }
            //薪资类型选择改变
            self.SelectSalaryTypeChange = function () {
                var UserName = "", Organization = "";
                if (self.selectedValue() === "Username" && !Common.Utilities.isEmpty(self.KeyValue())) {
                    UserName = self.KeyValue();
                    Organization = "";
                }
                if (self.selectedValue() === "Organization" && !Common.Utilities.isEmpty(self.KeyValue())) {
                    UserName = "";
                    Organization = self.KeyValue();
                }
                var obj = {
                    UserName: UserName,
                    Organization: Organization,
                    SalaryType: self.selectedSalaryItemTypeValue()
                };
                app.loading(true);
                self.fields([]);
                self.results([]);
                //报表没有参数
                var args = {
                    url: "api/Salary/GetEmpBaseSalaryRecords",
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json",
                    data: JSON.stringify(obj),
                    dataLoadCompleted: {
                        state: "",
                        Callback: function (state, module) {
                            app.loading(false);
                            self.EditOptions([]);
                        }
                    }
                };
                self.EmpBaseSalaryGridView.dataLoading(args);
                app.loading(true);
                self.isEnable(false);
                self.EditOptions([]);
            };
            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                app.EmpBaseSalaryClose(args);
            };

        };
        return EmpBaseSalaryViewModel;
    });
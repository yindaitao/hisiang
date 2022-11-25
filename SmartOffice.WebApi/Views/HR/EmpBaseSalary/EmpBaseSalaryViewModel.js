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

                    self.fields([]);
                    self.results([]);

                    //gridView 初始化
                    self.EmpBaseSalaryGridView.initializer({
                        objectName: "EmpBaseSalaryGridView",
                        tableId: self.modelId + "-gridview",
                        isAuto: true,
                        isNavigator: false,
                        fields: self.fields,
                        models: self.results
                    });

                } catch (e) {
                    app.message(e);
                }
            };

            //事件处理
            {
                //记录修改选项值
                self.InputChangeEvent = function (pIndex, cIndex, data, newValue) {
                    console.log(pIndex, cIndex, data, newValue);
                    var isHave = false;
                    ko.utils.arrayForEach(self.EditOptions(), function (item, index) {
                        if (item.pIndex === pIndex && item.cIndex === cIndex) {
                            item.optValue = data;
                            isHave = true;
                        }
                    });
                    if (!isHave) {
                        self.EditOptions().push({ pIndex: pIndex, cIndex: cIndex, optName: newValue.Name, EmployeeId: self.results()[pIndex]['工号'], optValue: data });
                    }
                    var jqObj = $(document.getElementById(pIndex + newValue.Name));
                    jqObj.css("color", "red");//修改后变色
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
                self.saveEvent = function () {
                    if (self.EditOptions().length <= 0) {
                        toastr.error("无任何修改项");
                        return false;
                    }
                    try {
                        app.loading(true);
                        Common.Utilities.ajax("api/Salary/SaveEmpBaseSalaryList", ko.toJSON(self.EditOptions()), function (response) {
                            if (response.RecordCount > 0) {
                                toastr.success('保存成功!');
                                if (Common.Utilities.isEmpty(self.KeyValue())) {
                                    self.refreshEvent();
                                }
                                else {
                                    self.search();
                                }
                                app.loading(false);
                            }
                        }, function (error) {
                            self.EditOptions([]);
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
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
                    self.loadSalaryData("", UserName, Organization, self.selectedSalaryItemTypeValue());

                    self.isEnable(false);
                    //app.loading(false);
                    self.EditOptions([]);
                };


                //加载薪资数据
                self.loadSalaryData = function (empId, empName, OrgName, SalaryType) {
                    app.loading(true);
                    var obj = {
                        EmpId: empId,
                        EmpName: empName,
                        Organization: OrgName,
                        SalaryType: SalaryType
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
                }


                //刷新按钮
                self.refreshEvent = function () {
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

                //excel导入功能
                self.excelImportToGridViewEvent = function (files, gridViewId) {
                    try {
                        var file = files[0];
                        var reader = new FileReader();
                        app.loading(true);

                        reader.onload = function (e) {
                            try {
                                var data = e.target.result;

                                var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                    type: 'base64'
                                });
                                //wb.SheetNames[0]是获取Sheets中第一个Sheet的名字
                                //wb.Sheets[Sheet名]获取第一个Sheet的数据

                                var models = [];
                                models = self.results();
                                self.results([]);
                                var flag = false;
                                self.cn = 0;
                                var dataList = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                                var excelRecordCount = dataList.length;
                                for (var i = 0; i < excelRecordCount; i++) {
                                    var excelLine = dataList[i];
                                    if (Common.Utilities.isEmpty(excelLine["工号"])) {
                                        app.message("EXCEL表中不存在【工号】数据列，请检查");
                                        return;
                                    }
                                    if (Common.Utilities.isEmpty(excelLine["姓名"])) {
                                        app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                        return;
                                    }
                                    var rowNo = 0;
                                    for (var k = 0; k < models.length; k++) {
                                        rowNo++;
                                        var item = models[k];
                                        //对应要更新的数据
                                        if (item["工号"] === excelLine["工号"] && item["姓名"] === excelLine["姓名"]) {
                                            //遍历字段
                                            var colNo = 0;
                                            for (var fieldName in excelLine) {
                                                colNo++;
                                                if (fieldName === "工号" || fieldName === "姓名" || fieldName === "部门") continue;
                                                item[fieldName] = excelLine[fieldName]
                                                self.EditOptions().push({ pIndex: rowNo, cIndex: colNo, optName: fieldName, EmployeeId: excelLine['工号'], optValue: excelLine[fieldName] });
                                                flag = true;
                                            }
                                        }
                                    }
                                }
                                if (flag) {
                                    self.isEnable(flag);
                                }
                                for (var n in models) {
                                    var line = models[n];
                                    self.results.push(line);
                                }
                                for (var n in self.EditOptions()) {
                                    var line = self.EditOptions()[n];
                                    var jqObj = $(document.getElementById(line["pIndex"] + line["optName"]));
                                    jqObj.css("color", "red");//修改后变色
                                }

                            }
                            catch (e) {
                                app.message(e);
                            }
                        };

                        reader.onloadend = function (arg1) {
                            console.log(arg1);
                            app.loading(false);
                        }

                        reader.readAsArrayBuffer(file);

                    } catch (e) {
                        app.message(e);
                    }
                }

                //薪资类型选择改变
                self.SelectSalaryTypeChange = function () {
                    var UserName = "", Organization = "";
                    if (self.selectedValue() === "UserName" && !Common.Utilities.isEmpty(self.KeyValue())) {
                        UserName = self.KeyValue();
                        Organization = "";
                    }
                    if (self.selectedValue() === "Organization" && !Common.Utilities.isEmpty(self.KeyValue())) {
                        UserName = "";
                        Organization = self.KeyValue();
                    }

                    self.loadSalaryData("", UserName, Organization, self.selectedSalaryItemTypeValue());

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

            }

        };
        return EmpBaseSalaryViewModel;
    });
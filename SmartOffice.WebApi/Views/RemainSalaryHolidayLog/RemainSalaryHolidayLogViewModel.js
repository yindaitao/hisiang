require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RemainSalaryHolidayLogModel: "Views/Models/RemainSalaryHolidayLogModel"
    }
});
define(['Enumerator', 'RemainSalaryHolidayLogModel'],
    function (Enumerator, RemainSalaryHolidayLogModel) {
        var RemainSalaryHolidayLogViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "RemainSalaryHolidayLogInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new RemainSalaryHolidayLogModel();

            //列表
            self.RemainSalaryHolidayLogGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.RemainSalaryHolidayLog = new myModel.RemainSalaryHolidayLog({});

            //绑定对象到UI
            self.RemainSalaryHolidayLogList = ko.observableArray();

            //当前年份
            self.currentYear = ko.observable();

            //当前月份
            self.currentMonth = ko.observable();

            //是否带薪
            self.isSalary = ko.observable(false);

            //有需要保存的数据
            self.isSave = ko.observable(false);

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //模板路径
            self.ImportTemplatePath = ko.observable("");

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.RemainSalaryHolidayLogGridView.initializer({
                        objectName: "RemainSalaryHolidayLogGridView",
                        tableId: self.modelId + "-gridview",

                        model: myModel.RemainSalaryHolidayLog,
                        models: self.RemainSalaryHolidayLogList
                    });

                    //获取模板下载路径
                    Common.Utilities.ajax("api/RemainSalaryHolidayLog/GetImportTemplatePath", {}, function (response) {
                        self.ImportTemplatePath(response);
                    }, function (error) {

                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.RemainSalaryHolidayLogGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    self.isSave = ko.computed(function () {
                        var result = ko.observable(false);
                        ko.utils.arrayForEach(self.RemainSalaryHolidayLogList(), function (line, index) {
                            if (line.Status() === true || line.UIStatus() !== "Original")
                                result(true);
                        });
                        return result();
                    });
                } catch (e) {
                    app.message(e);
                }
            };

            //事件
            {

                self.AllSelectedCheckbox = ko.observable("No");
                self.selectedList = ko.observableArray();

                //全选操作
                self.allSelectedEvent = function (obj, element, context) {
                    try {
                        if (self.AllSelectedCheckbox() === "Yes") {
                            for (var i in self.RemainSalaryHolidayLogList()) {
                                var line = self.RemainSalaryHolidayLogList()[i];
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
                        console.log("选择了" + self.selectedList().length);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //日期变化时
                self.dataChangedEvent = function (value) {
                    try {

                        //gridView 加载数据
                        self.RemainSalaryHolidayLogGridView.dataLoading({
                            url: "api/RemainSalaryHolidayLog/GetRecords",
                            model: myModel.RemainSalaryHolidayLog,
                            models: self.RemainSalaryHolidayLogList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4), Relationship: "AND" }
                                ],
                                Sorts: [
                                    { FieldName: "UserName", type: "Descending" },
                                    { FieldName: "HolidayTypeName", type: "Descending" }
                                ]
                            },
                        });

                    } catch (e) {
                        app.message(e);
                    }
                }

                //选择人员
                self.selectEmployeeEvent = function () {
                    try {

                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", },
                        ];
                        var args = {
                            url: "api/Employee/GetRecords",
                            //isSingle: true,
                            title: "请选择人员",
                            searchField: "名称",
                            primaryKey: "EmployeeName",
                            init: {
                                fields: [
                                    { name: "EmployeeId", description: "员工Id", width: 70 },
                                    { name: "EmployeeName", description: "员工名称", width: 150 },
                                    { name: "UserId", description: "员工编号", width: 150 },
                                ]
                            },
                            model: function (obj) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.EmployeeId = ko.observable(obj.EmployeeId);
                                myself.EmployeeName = ko.observable(obj.EmployeeName);
                                myself.UserId = ko.observable(obj.UserId);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedDatas) {
                                for (var i in selectedDatas) {
                                    var selectedData = selectedDatas[i];
                                    self.RemainSalaryHolidayLogGridView.addRow({
                                        CreatorId: app.user.userId(),
                                        Creator: app.user.userName(),
                                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                        UIStatus: "New",
                                        UserId: selectedData.UserId,
                                        UserName: selectedData.EmployeeName,
                                        Year: self.currentYear().substr(0, 4),
                                        CanSplitUse: 'Yes',
                                        UnitText: 'Day',
                                        Activated: 'Yes'
                                    }, true);
                                }
                            },
                            noSelectedValueCallBack: function () {

                            }
                        }
                        Common.ChooseFormList.show(app, args);

                    } catch (e) {
                        app.message(e);
                    }
                }

                self.IsDelete = ko.observable(false);
                var DeleteDataList3 = [];
                //删除选择的人员
                self.deleteEvent = function () {
                    try {
                        if (self.selectedList().length <= 0) {
                            toastr.warning("未选中任何行");
                            return;
                        }
                        //新添加的行可以直接删除，不需要传到后台
                        ko.utils.arrayForEach(self.selectedList(), function (item, index) {
                            if (item.UIStatus() !== "New") {
                                item.UIStatus("Delete");
                                DeleteDataList3.push(item);
                            }
                        });

                        if (DeleteDataList3.length > 0) {
                            self.IsDelete(true);
                            self.saveEvent();
                        }
                        else {
                            self.RemainSalaryHolidayLogGridView.refresh();
                            self.selectedList([]);
                        }
                    } catch (e) {
                        app.message(e);
                    }
                };

                //导入数据
                self.importEvent = function (files, gridViewId) {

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
                                self.cn = 0;
                                var dataList = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
                                var recordCount = dataList.length;
                                for (var i = 0; i < recordCount; i++) {
                                    var line = dataList[i];
                                    if (Common.Utilities.isEmpty(line["姓名"])) {
                                        app.message("EXCEL表中不存在【姓名】数据列，请检查");
                                        return;
                                    }

                                    var newLine = self.RemainSalaryHolidayLogGridView.addRow({
                                        CreatorId: app.user.userId(),
                                        Creator: app.user.userName(),
                                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                        UIStatus: "New",
                                        Activated:"Yes",
                                        UserId: '',
                                        UserName: line['姓名'],
                                        TotalNum: line["总量"],
                                        RemainNum: line["剩余量"],
                                        Year: self.currentYear().substr(0, 4),
                                        HolidayTypeName: line['假期类型'],
                                        CanSplitUse: line['是否允许累加使用'] === '是' ? 'Yes' : 'No',
                                        UnitText: line['计量单位'] === '天' ? 'Day' : 'Hour',
                                        EnabledSdt: line['启用开始时间'],
                                        EnabledEdt: line['启用结束时间'],
                                        Remarks: line['备注']
                                    }, true);

                                    /*查询员工工号*/
                                    var EmployeeName = line["姓名"];

                                    var conditions = [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "EmployeeStatus", Operation: "EQUAL", ConditionValue: "C", Relationship: "AND" },
                                    ];
                                    if (Common.Utilities.isEmpty(EmployeeName) === false) {
                                        conditions.push({ FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: EmployeeName, Relationship: "AND" });
                                    }
                                    //获取分支机构
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            LoadChildren: "NoLoad",
                                            Conditions: conditions
                                        }
                                    };
                                    var requestData = {
                                        newLine: newLine,
                                        RecordCount: recordCount
                                    };
                                    Common.Utilities.ajaxWithData("api/Employee/GetRecords", criteria, requestData, function (response, requestData) {
                                        if (response.RecordCount >= 1) {
                                            requestData.newLine.UserId(response.data[0].UserId);
                                            requestData.newLine.UserName(response.data[0].EmployeeName);
                                        }
                                    }, function (e) {
                                        app.message(e);
                                    });


                                    /*查询假期类型编码*/
                                    var HolidayTypeName = line["假期类型"];

                                    conditions = [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    ];
                                    if (Common.Utilities.isEmpty(HolidayTypeName) === false) {
                                        conditions.push({ FieldName: "Name", Operation: "EQUAL", ConditionValue: HolidayTypeName, Relationship: "AND" });
                                    }
                                    //获取分支机构
                                    criteria = {
                                        type: "Search",
                                        Parameter: {
                                            LoadChildren: "NoLoad",
                                            Conditions: conditions
                                        }
                                    };
                                    requestData = {
                                        newLine: newLine,
                                        RecordCount: recordCount
                                    };
                                    Common.Utilities.ajaxWithData("api/HolidayType/GetRecords", criteria, requestData, function (response, requestData) {
                                        if (response.RecordCount >= 1) {
                                            requestData.newLine.HolidayType(response.data[0].Code);
                                            requestData.newLine.HolidayTypeName(response.data[0].Name);
                                        }
                                    }, function (e) {
                                        app.message(e);
                                    });
                                }
                            }
                            catch (e) {
                                app.message(e);
                            }
                        };

                        reader.onloadend = function (arg1) {
                            console.log(arg1);
                            app.loading(false);
                        };

                        reader.readAsArrayBuffer(file);

                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存
                self.saveEvent = function () {
                    try {
                        app.loading(true);
                        var handleDataList = [];

                        for (var i in self.RemainSalaryHolidayLogList()) {
                            var line = self.RemainSalaryHolidayLogList()[i];
                            if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                                handleDataList.push(line);
                            }
                        }

                        if (self.IsDelete() === false) {
                            var isReturn = false;
                            ko.utils.arrayForEach(handleDataList, function (item, index) {
                                if (Common.Utilities.isEmpty(item.RemainNum())) {
                                    toastr.warning("剩余量不能为空！！");
                                    isReturn = true;
                                }
                            });
                            if (isReturn) {
                                app.loading(false);
                                return false;
                            }
                        }

                        DeleteDataList3.forEach(function (line) {
                            handleDataList.push(line);
                        });

                        Common.Utilities.ajax("api/RemainSalaryHolidayLog/Save", ko.toJSON(handleDataList), function (response) {
                            self.RemainSalaryHolidayLogGridView.refresh();
                            app.loading(false);
                            toastr.success('保存成功!');
                            self.selectedList([]);
                            DeleteDataList3 = [];
                            self.IsDelete(false);
                        }, function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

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
                            conds.push({ FieldName: "Year", Operation: "CONTAIN", ConditionValue: self.currentYear(), Relationship: "AND" });
                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                        }
                        ko.utils.arrayForEach(conds, function (item, index) {
                            self.Conditions.push(item);
                        });

                        //gridView 加载数据
                        self.RemainSalaryHolidayLogGridView.dataLoading({
                            url: "api/RemainSalaryHolidayLog/GetRecords",
                            model: myModel.RemainSalaryHolidayLog,
                            models: self.RemainSalaryHolidayLogList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: conds,
                                Sorts: [
                                    { FieldName: "UserName", type: "Descending" },
                                    { FieldName: "HolidayTypeName", type: "Descending" }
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
                        self.RemainSalaryHolidayLogGridView.dataLoading({
                            url: "api/RemainSalaryHolidayLog/GetRecords",
                            model: myModel.RemainSalaryHolidayLog,
                            models: self.RemainSalaryHolidayLogList,
                            data: {

                                LoadChildren: "NoLoad",
                                Conditions: cons,
                                Sorts: [
                                    { FieldName: "UserName", type: "Descending" },
                                    { FieldName: "HolidayTypeName", type: "Descending" }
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
                        var data = ko.toJS(self.RemainSalaryHolidayLogList());

                        Common.Utilities.downloadForJS(data);

                    } catch (e) {
                        app.message(e);
                    }
                }

                //一键生成数据
                self.MakeEveryOneData = function () {
                    app.message("确定要生成【" + self.currentYear() + "】年的假期剩余数据?如果选择【是】新数据会覆盖之前数据。建议做好备份!!!", "YesNo", function (result) {
                        if (result) {
                            app.loading(true);
                            var entity = { Year: self.currentYear() };
                            Common.Utilities.ajax("api/RemainSalaryHolidayLog/MakeEveryOneData", ko.toJSON(entity), function (response) {
                                if (response.RecordCount > 0) {
                                    toastr.success(response.data);
                                }
                                app.loading(false);
                            }, function (error) {
                                app.message(error);
                            });
                        }
                    });
                };

            }


            //漏斗
            {
                /////////////请假类型/////////////////////////////////////////////////////////
                {
                    //获取请假类型
                    self.selectHolidayType = function (element, data, conditions, consss) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/HolidayType/GetRecords",
                                isSingle: true,
                                title: "请选择类型",
                                searchField: "类型名称",
                                primaryKey: "Code",
                                init: {
                                    fields: [
                                        { name: "Code", description: "编码", width: 80 },
                                        { name: "Name", description: "名称", width: 200 }
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(branch.Code);
                                    myself.Name = ko.observable(branch.Name);
                                    myself.isSalary = ko.observable(branch.isSalary);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.isSalary(selectedData.isSalary);
                                    //如果是带还薪假，则获取当前用户可休的天数
                                    if (self.isSalary() === "Yes") {
                                        data.HolidayType(selectedData.Code);
                                        data.HolidayTypeName(selectedData.Name);
                                        var str = { HolidayType: selectedData.Code, UserId: data.UserId() };
                                        Common.Utilities.ajax("api/HolidayType/GetRestDaysByCalc", JSON.stringify(str), function (res) {
                                            if (res.RecordCount > 0) {
                                                data.RemainNum(res.data.restDays);
                                                data.TotalNum(res.data.holidays);
                                            } else {
                                                data.RemainNum(null);
                                                data.TotalNum(null);
                                            }
                                        }, function (error) {
                                            data.RemainNum(null);
                                            data.TotalNum(null);
                                            app.message(error);
                                        });
                                    } else {
                                        toastr.error(selectedData.Name + "非带薪假期类型");
                                    }
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {
                                        //当触发的事件不是值变化触发时，就不需要清楚数据
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //类型名称发生改变时触发
                    self.changeHolidayType = function (value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "HolidayTypeName", Operation: "CONTAIN", ConditionValue: value, Relationship: "OR", BracketOpenNum: "1" },
                                { FieldName: "Remarks", Operation: "CONTAIN", ConditionValue: value, BracketCloseNum: "1" }
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/Project/GetProjects", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    //
                                } else {
                                    //
                                }
                            } else {
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    };
                }

            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId
                };
                if (self.isSave()) {
                    app.message("有未保存数据，是否要关闭此窗体？", "YesNo", function (result) {
                        if (result) {
                            app.RemainSalaryHolidayLogClose(args);
                        }
                    });
                }
                else {
                    app.RemainSalaryHolidayLogClose(args);
                }
            };

        };
        return RemainSalaryHolidayLogViewModel;
    });
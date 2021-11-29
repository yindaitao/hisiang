require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        PerformanceModel: "Views/Models/PerformanceModel"
    }
});
define(['Enumerator', 'PerformanceModel'],
    function (Enumerator, PerformanceModel) {
        var PerformanceViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "PerformanceInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myModel = new PerformanceModel();

            //列表
            self.PerformanceGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.Performance = new myModel.Performance({});

            //绑定对象到UI
            self.PerformanceList = ko.observableArray();

            //当前月份
            self.currentYearMonth = ko.observable();

            //有需要保存的数据
            self.isSave = ko.observable(false);

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Canceled", Operation: "EQUAL", ConditionValue: "N", Relationship: "AND" }
                //{ FieldName: "Code", Operation: "NOT_EQUAL", ConditionValue: "top" }
            ];

            //ViewModel初始化
            self.initialize = function () {
                try {

                    //gridView 初始化
                    self.PerformanceGridView.initializer({
                        objectName: "PerformanceGridView",
                        tableId: self.modelId + "-gridview",

                        model: myModel.Performance,
                        models: self.PerformanceList
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.PerformanceGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    self.isSave = ko.computed(function () {
                        var result = ko.observable(false);
                        ko.utils.arrayForEach(self.PerformanceList(), function (line, index) {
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
                            for (var i in self.PerformanceList()) {
                                var line = self.PerformanceList()[i];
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
                        self.PerformanceGridView.dataLoading({
                            url: "api/Performance/GetRecords",
                            model: myModel.Performance,
                            models: self.PerformanceList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Year", Operation: "EQUAL", ConditionValue: value.substr(0, 4), Relationship: "AND" },
                                    { FieldName: "Month", Operation: "EQUAL", ConditionValue: value.substr(value.length - 2, 2), Relationship: "AND" }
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
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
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
                                ]
                            },
                            model: function (obj) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.EmployeeId = ko.observable(obj.EmployeeId);
                                myself.EmployeeName = ko.observable(obj.EmployeeName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedDatas) {
                                for (var i in selectedDatas) {
                                    var selectedData = selectedDatas[i];

                                    self.PerformanceGridView.addRow({
                                        CreatorId: app.user.userId(),
                                        Creator: app.user.userName(),
                                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                        UIStatus: "New",
                                        EmployeeId: selectedData.EmployeeId,
                                        EmployeeName: selectedData.EmployeeName,
                                        Year: self.currentYearMonth().substr(0, 4),
                                        Month: self.currentYearMonth().substr(self.currentYearMonth().length - 2, 2)
                                    }, false);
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
                            self.PerformanceGridView.refresh();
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

                                    var newLine = self.PerformanceGridView.addRow({
                                        CreatorId: app.user.userId(),
                                        Creator: app.user.userName(),
                                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                                        UIStatus: "New",
                                        EmployeeId: '',
                                        EmployeeName: line['姓名'],
                                        Quantity: parseFloat(line["数量"]),
                                        Amount: parseFloat(line["金额"].replace(',', '')),
                                        Year: self.currentYearMonth().substr(0, 4),
                                        Month: self.currentYearMonth().substr(self.currentYearMonth().length - 2, 2),
                                        Remarks: line['备注']
                                    }, false);

                                    var EmployeeName = line["姓名"];

                                    var conditions = [
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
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
                                            requestData.newLine.EmployeeId(response.data[0].EmployeeId);
                                            requestData.newLine.EmployeeName(response.data[0].EmployeeName);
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

                        for (var i in self.PerformanceList()) {
                            var line = self.PerformanceList()[i];
                            if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {
                                handleDataList.push(line);
                            }
                        }

                        if (self.IsDelete() === false) {
                            var isReturn = false;
                            ko.utils.arrayForEach(handleDataList, function (item, index) {
                                if (Common.Utilities.isEmpty(item.Quantity()) || Common.Utilities.isEmpty(item.Amount())) {
                                    toastr.warning("数量或金额不能为空！！");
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

                        Common.Utilities.ajax("api/Performance/Save", ko.toJSON(handleDataList), function (response) {
                            self.PerformanceGridView.refresh();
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

                            conds.push({ FieldName: columnName.Code, Operation: "EQUAL", ConditionValue: fieldValue, Relationship: "AND" });

                        }
                        ko.utils.arrayForEach(conds, function (item, index) {
                            self.Conditions.push(item);
                        });

                        //gridView 加载数据
                        self.PerformanceGridView.dataLoading({
                            url: "api/Performance/GetRecords",
                            model: myPerformanceModel.Performance,
                            models: self.PerformanceList,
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
                        self.PerformanceGridView.dataLoading({
                            url: "api/Performance/GetRecords",
                            model: myPerformanceModel.Performance,
                            models: self.PerformanceList,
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
                        var data = ko.toJS(self.PerformanceList());

                        Common.Utilities.downloadForJS(data);

                    } catch (e) {
                        app.message(e);
                    }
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
                            app.PerformanceClose(args);
                        }
                    });
                }
                else {
                    app.PerformanceClose(args);
                }
            };

        };
        return PerformanceViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        SalarySolutionModel: "Views/Models/SalarySolutionModel",
        SalaryItemModel: "Views/Models/SalaryItemModel",
        SalaryItemViewModel: "Views/HR/SalarySolution/SalaryItemViewModel"
    }
});
define(['Enumerator', 'SalarySolutionModel', 'SalaryItemModel', 'SalaryItemViewModel'],
    function (Enumerator, SalarySolutionModel, SalaryItemModel, SalaryItemViewModel) {
        var SalarySolutionViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "SalarySolutionInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new SalarySolutionModel();

            //收款核销
            self.SalarySolution = new myModel.SalarySolution({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //员工表
            self.SalarySolutionGridView = new MagicBox.GridView();

            //薪资项目
            self.SalaryItemGridView = new MagicBox.GridView();

            //权限用户表
            self.SalaryAuthorGridView = new MagicBox.GridView();

            //薪资项目查询关键字
            self.SalaryItemKeyValue = ko.observable();

            //Model
            var mySalaryItemModel = new SalaryItemModel();

            self.SalaryItemList = ko.observableArray();

            var flagData = ko.observable(false);

            //控制工资项目页签显示
            self.IsShowSalaryItemTab = ko.observable(false);


            //是否复制薪资方案
            self.isCopySolution = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    console.log("SalarySolution");
                    //gridView 初始化
                    self.SalarySolutionGridView.initializer({
                        objectName: "SalarySolutionGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.SalarySolutionLine,
                        models: self.SalarySolution.SalarySolutionLines,
                        displayCount: 200
                    });

                    //gridView 初始化
                    self.SalaryItemGridView.initializer({
                        objectName: "SalaryItemGridView",
                        tableId: self.modelId + "-item-gridview",
                        model: mySalaryItemModel.SalaryItem,
                        models: self.SalaryItemList,
                        displayCount: 200
                    });

                    //GridView 权限用户表初始化
                    self.SalaryAuthorGridView.initializer({
                        objectName: "SalaryAuthorGridView",
                        tableId: self.modelId + "-Author-gridview",
                        model: myModel.SalaryAuthorLine,
                        models: self.SalarySolution.SalaryAuthorLines,
                        displayCount: 200
                    });


                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.SalarySolution, "", self.SalarySolution);
                                    flagData(true);
                                }
                                break;
                            case "SearchAdd"://创建新订单
                                {

                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/SalarySolution/GetRecordsNoCompanyId", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.SalarySolution, response.data[0], self.SalarySolution);
                                            self.SalarySolution.UIStatus("New");
                                            self.SalarySolution.Canceled("N");

                                            self.SalarySolution.SalarySolutionLines([]);
                                            //gridView 加载数据
                                            self.SalaryItemGridView.dataLoading({
                                                url: "api/SalaryItem/GetRecordsNoCompanyId",
                                                model: mySalaryItemModel.SalaryItem,
                                                models: self.SalaryItemList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolution.DocEntry() }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "VisOrder", type: "Ascending" }
                                                    ],
                                                    dataLoadCompleted: {
                                                        state: '',
                                                        callback: function () {
                                                            var salaryItemMaxDocEntry = Common.Utilities.GetMaxDocEntry("SalaryItem");
                                                            ko.utils.arrayForEach(self.SalaryItemList(), function (item, index) {
                                                                item.DocEnty(parseInt(salaryItemMaxDocEntry) + 1);
                                                                item.UIStatus("New");
                                                            });
                                                        }
                                                    }
                                                }
                                            });
                                            self.SalarySolution.SalaryAuthorLines([]);
                                            self.SalaryAuthorGridView.addRow({
                                                DocEntry: self.SalarySolution.DocEntry(),
                                                LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                                                VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                                                UIStatus: "New",
                                                UserId: app.user.userId(),
                                                UserName: app.user.userName()
                                            });
                                            self.isCopySolution(true);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            default://根据单据号加载
                                {

                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/SalarySolution/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.SalarySolution, response.data[0], self.SalarySolution);

                                            //gridView 加载数据
                                            self.SalaryItemGridView.dataLoading({
                                                url: "api/SalaryItem/GetRecords",
                                                model: mySalaryItemModel.SalaryItem,
                                                models: self.SalaryItemList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolution.DocEntry() }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "VisOrder", type: "Ascending" }
                                                    ]
                                                }
                                            });

                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.SalarySolutionGridView.loading();
                        var State2 = self.SalaryItemGridView.loading();
                        if (flagData() === true && State === false && State2 === false) {
                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });


                    //查询有无权限看【工资项目页签】
                    self.ValidateIsShowSalaryItemTab();
                }
                catch (e) {
                    app.message(e);
                }
            };

            self.ValidateIsShowSalaryItemTab = function () {
                if (self.SalarySolution.UIStatus() === 'New') {
                    self.IsShowSalaryItemTab(true);
                } else {
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "Load",
                            Conditions: [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserId", Operation: "EQUAL", ConditionValue: app.user.userId(), Relationship: "AND" },
                                { FieldName: "ModulCode", Operation: "EQUAL", ConditionValue: "SalarySolutionForm", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company(), Relationship: "AND" }
                            ]
                        }
                    };

                    Common.Utilities.ajax("api/DataAuthorization/GetDataAuthorizationList", JSON.stringify(criteria),
                        function (res) {
                            if (res.RecordCount > 0) {
                                ko.utils.arrayForEach(res.data[0].DataButtonAuthorizations, function (item, index) {
                                    if (item.BtnName === '工资项目') {
                                        self.IsShowSalaryItemTab(true);
                                    }
                                });
                            }
                        },
                        function (err) {
                            app.message(err);
                        });
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.SalarySolutionClose(args);
                        }
                    });
                }
                else {
                    app.SalarySolutionClose(args);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("SalarySolution"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.SalarySolution.Canceled("Yes");
                                self.SalarySolution.UIStatus("Modify");
                                Common.Utilities.ajax("api/SalarySolution/Save", ko.toJSON(self.SalarySolution),
                                    //执行成功
                                    function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.SalarySolution, response.data, self.SalarySolution);
                                            toastr.success('作废成功!');
                                            self.closing();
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
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //保存事件
                self.saveEvent = function (myself, event, callback) {
                    try {
                        app.loading(true);
                        //if (Common.Utilities.isEmpty(self.SalarySolution.HolidayTypeName())) {
                        //    app.message("请选择请假类型");
                        //    return false;
                        //}
                        if (self.isCopySolution()) {
                            self.copySaveEvent();
                            return false;
                        }

                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.SalarySolution.SalarySolutionLines().push(line);
                        });

                        //子对象删除行处理
                        DeleteAuthorDataList.forEach(function (line) {
                            self.SalarySolution.SalaryAuthorLines().push(line);
                        });

                        Common.Utilities.ajax("api/SalarySolution/Save", ko.toJSON(self.SalarySolution),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.SalarySolution, response.data, self.SalarySolution);
                                    if (options.Method === "Search") {
                                        if (options.callback) {
                                            options.callback();
                                        }
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.SalarySolution(response.data));
                                        self.isSave(false);
                                    }
                                    toastr.success('保存成功!');
                                    app.loading(false);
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复制解决方案保存
                self.copySaveEvent = function () {
                    try {
                        if (Common.Utilities.isEmpty(self.SalarySolution.SolutionName())) {
                            app.message("请填写方案名称");
                            return false;
                        }
                        app.loading(true);
                        Common.Utilities.ajax("api/SalarySolution/Save", ko.toJSON(self.SalarySolution),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    /*保存薪资方案项目-开始*/
                                    var DocEntryNum = response.data.DocEntry;
                                    ko.utils.arrayForEach(self.SalaryItemList(), function (item, index) {
                                        item.SolutionId(DocEntryNum);
                                        item.UIStatus("New");
                                    });
                                    try {
                                        Common.Utilities.ajax("api/SalaryItem/SaveList", ko.toJSON(self.SalaryItemList()), function (res) {
                                            if (res.RecordCount <= 0) {
                                                app.message(res.data);
                                            }
                                            toastr.success('保存成功!');
                                            app.loading(false);
                                        }, function (err) {
                                            app.message(res.data);
                                        });
                                    } catch (e) {
                                        app.message(e);
                                    }

                                    /*保存薪资方案项目-结束*/
                                    Common.Utilities.InitNewObject(myModel.SalarySolution, response.data, self.SalarySolution);
                                    options.Models.splice(0, 0, new myModel.SalarySolution(response.data));
                                    self.isSave(false);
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
                                app.loading(false);
                                app.message(e);
                            }
                        );
                    } catch (e) {
                        app.loading(false);
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.SalarySolution, "", self.SalarySolution);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //复制解决方案
                self.copySolutionEvent = function () {
                    self.isSave(true);
                    self.isCopySolution(true);
                    self.SalarySolution.SolutionName("");
                    self.SalarySolution.UIStatus("New");
                    self.SalarySolution.Canceled("N");
                    self.SalarySolution.SalaryAuthorLines(null);
                    self.SalarySolution.SalaryAuthorLines([]);
                    self.SalarySolution.SalarySolutionLines(null);
                    self.SalarySolution.SalarySolutionLines([]);
                    //获取薪资方案最大编号
                    self.SalarySolution.DocEntry(Common.Utilities.GetMaxDocEntry("SalarySolution"));

                    var salaryItemMaxDocEntry = Common.Utilities.GetMaxDocEntry("SalaryItem");
                    ko.utils.arrayForEach(self.SalaryItemList(), function (item, index) {
                        item.DocEntry(parseInt(salaryItemMaxDocEntry) + index);
                        item.UIStatus("New");
                    });
                    self.SalaryAuthorGridView.addRow({
                        DocEntry: self.SalarySolution.DocEntry(),
                        LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                        VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                        UIStatus: "New",
                        UserId: app.user.userId(),
                        UserName: app.user.userName()
                    });
                };

                //gridview(报销费用)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: false,
                                title: "参与计薪人员",
                                searchField: "姓名",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeName", description: "姓名", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                    //myself.CompanyId = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    selectedDatas.forEach(function (selectedData) {
                                        self.SalarySolutionGridView.addRow({
                                            DocEntry: self.SalarySolution.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),
                                            EmployeeId: selectedData.EmployeeId,
                                            EmployeeName: selectedData.EmployeeName,
                                            InvOrganizationCode: selectedData.OrganizationCode,
                                            InvOrganizationName: selectedData.OrganizationName,
                                            UIStatus: "New"
                                        });
                                    });
                                },
                                noSelectedValueCallBack: function () {
                                   
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.SalarySolutionGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.SalarySolution.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.SalarySolutionGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //分摊明细选择组织机构
                    {
                        var eachOrganization = function (obj) {
                            ko.utils.arrayForEach(obj, function (item, index) {

                                //获取组织下的人员
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            LoadChildren: "NoLoad",
                                            Conditions: [
                                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                                { FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: item.code, Relationship: "AND" },
                                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" }
                                            ]
                                        }
                                    };

                                    Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria),
                                        function (res) {
                                            if (res.RecordCount > 0) {
                                                //自动添加行
                                                ko.utils.arrayForEach(res.data, function (item, index) {

                                                    self.SalarySolutionGridView.addRow({
                                                        DocEntry: self.SalarySolution.DocEntry(),
                                                        LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),
                                                        VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),
                                                        InvOrganizationCode: item.OrganizationCode,
                                                        InvOrganizationName: item.OrganizationName,
                                                        EmployeeId: item.EmployeeId,
                                                        EmployeeName: item.EmployeeName,
                                                        UIStatus: "New"
                                                    });
                                                });
                                            }

                                        },
                                        function (err) {
                                            app.message(err);
                                        });
                                }

                                if (item.children.length > 0) {
                                    eachOrganization(item.children);
                                }

                            });
                        };

                        //分摊明细选择组织机构
                        self.selectOrganizationEvent = function () {
                            try {

                                app.loading(true);
                                var treeId = "#" + self.modelId + "-Organizationtree";
                                MagicBox.Tree.initializer(treeId);
                                var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                                //使用正则全部匹配
                                var reg = new RegExp("HtmlStringTemplate", "g");
                                var newString = self.modelId;
                                htmlContent = htmlContent.replace(reg, newString);

                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ],
                                    },
                                };

                                Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
                                    var organizationUser = ko.mapping.fromJS(result);

                                    var args = {
                                        init: {
                                            title: "组织机构",
                                            data: {
                                                organizationUser: organizationUser,
                                            },
                                            htmlContent: htmlContent
                                        },
                                        bindEventHandle: {
                                            confirm: function () {
                                                var thisSelf = this;
                                                var element = $(treeId + ".tree .selectedItem");
                                                var line = ko.dataFor(element[0]);

                                                //获取当前部门下的部门
                                                {
                                                    Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(line.code()),
                                                        function (res) {
                                                            if (res.length > 0) {

                                                                eachOrganization(res);

                                                            }
                                                        },
                                                        function (err) {
                                                            app.message(err);
                                                        });
                                                }

                                                thisSelf.closing();
                                            },
                                            cancel: function () {
                                                var thisSelf = this;
                                                thisSelf.closing();
                                            }
                                        }
                                    };
                                    Common.message.ShowCustomer(app, args);

                                }, function (error) {
                                    app.message(error);
                                });

                            } catch (e) {
                                app.message(e);
                            }
                        }
                    }

                    //excel导入功能
                    self.excelImportToGridViewEvent = function (files, gridViewId) {
                        try {
                            var file = files[0];
                            var reader = new FileReader();

                            reader.onload = function (e) {
                                try {
                                    var data = e.target.result;

                                    var wb = XLSX.read(btoa(Common.Utilities.fixdata(data)), {//手动转化
                                        type: 'base64'
                                    });
                                    app.loading(true);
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

                                        var newLine = self.SalarySolutionGridView.addRow({
                                            DocEntry: self.SalarySolution.DocEntry(),
                                            LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),
                                            VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalarySolutionLines().concat(DeleteDataList)),

                                            UIStatus: "New"
                                        });

                                        var InvOrganizationName = line["部门"];
                                        var EmployeeName = line["姓名"];

                                        var conditions = [
                                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        ];
                                        if (Common.Utilities.isEmpty(InvOrganizationName) === false) {
                                            conditions.push({ FieldName: "OrganizationName", Operation: "CONTAIN", ConditionValue: InvOrganizationName, Relationship: "AND" });
                                        }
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
                                                requestData.newLine.InvOrganizationCode(response.data[0].OrganizationCode);
                                                requestData.newLine.InvOrganizationName(response.data[0].OrganizationName);
                                                requestData.newLine.EmployeeId(response.data[0].EmployeeId);
                                                requestData.newLine.EmployeeName(response.data[0].EmployeeName);
                                                self.cn++;
                                                if (requestData.RecordCount === self.cn) {
                                                    app.loading(false);
                                                }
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
                                app.loading(false);
                            };
                            reader.readAsArrayBuffer(file);

                        } catch (e) {
                            app.message(e);
                        }
                    };

                }
                //gridview(权限用户)添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteAuthorDataList = [];

                    //添加行
                    self.newAuthorLineEvent = function () {
                        try {
                            self.SalaryAuthorGridView.addRow({
                                DocEntry: self.SalarySolution.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.SalarySolution.SalaryAuthorLines().concat(DeleteAuthorDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //删除行
                    self.deleteAuthorLineEvent = function () {
                        try {
                            var line = self.SalaryAuthorGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteAuthorDataList.push(line);
                                self.SalarySolution.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.SalaryAuthorGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    };
                }

                //工资项目事件
                {
                    //添加工资项目事件
                    self.newSalaryItemEvent = function () {
                        try {
                            app.loading(true);
                            var args = {
                                app: app,
                                modelForm: true,
                                BusinessObjectName: "SalaryItem",
                                BusinessObjectType: SalaryItemViewModel,
                                html: "Views/SalarySolution/SalaryItem.html",
                                Method: "New",//New And Search
                                Models: self.SalaryItemList,
                                baseObject: self.SalarySolution,
                                callback: function () {
                                    self.SalaryItemGridView.refresh();
                                }
                            };
                            Common.Utilities.show(args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //重新排序工资项目事件
                    self.VisOrderSalaryItemEvent = function () {
                        app.loading(true);
                        try {
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    Conditions: [
                                        { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolution.DocEntry(), Relationship: "AND" }
                                    ]
                                }
                            };
                            Common.Utilities.ajax("api/SalaryItem/VisOrderSalaryItem", JSON.stringify(criteria), function (res) {
                                app.message("排序成功");
                                app.loading(false);
                            }, function (error) {
                                app.message(error);
                            });

                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //查询薪资项目
                    self.btnSearchSalaryItemEvent = function () {
                        //gridView 加载数据
                        self.SalaryItemGridView.dataLoading({
                            url: "api/SalaryItem/GetRecords",
                            model: mySalaryItemModel.SalaryItem,
                            models: self.SalaryItemList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolution.DocEntry(), Relationship: "AND" },
                                    { FieldName: "FieldName", Operation: "CONTAIN", ConditionValue: self.SalaryItemKeyValue(), Relationship: "AND" }
                                ],
                                Sorts: [
                                    { FieldName: "VisOrder", type: "Ascending" }
                                ]
                            }
                        });
                    };

                    //薪资项目查询刷新按钮
                    self.btnRefreshSalaryItemEvent = function () {
                        //gridView 加载数据
                        self.SalaryItemGridView.dataLoading({
                            url: "api/SalaryItem/GetRecords",
                            model: mySalaryItemModel.SalaryItem,
                            models: self.SalaryItemList,
                            data: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "SolutionId", Operation: "EQUAL", ConditionValue: self.SalarySolution.DocEntry(), Relationship: "AND" }
                                ],
                                Sorts: [
                                    { FieldName: "VisOrder", type: "Ascending" }
                                ]
                            }
                        });
                        self.SalaryItemKeyValue("");
                    };
                }




                //打开订单详情模块
                self.showSalaryItemDetail = function (line) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            modelForm: true,
                            BusinessObjectName: "SalaryItem",
                            BusinessObjectType: SalaryItemViewModel,
                            html: "Views/SalarySolution/SalaryItem.html",
                            Method: "Search",
                            Models: self.SalaryItemList,
                            baseObject: line,
                            callback: function () {
                                self.SalaryItemGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }

            //漏斗
            {

                /////////////分摊选择人员/////////////////////////////////////////////////////////
                {
                    //获取执行人
                    self.selectEmployeeEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeStatus", Operation: "NOT_EQUAL", ConditionValue: "L", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: false,
                                title: "参与计薪人员",
                                searchField: "姓名",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeName", description: "姓名", width: 100 },
                                        { name: "OrganizationName", description: "部门名称", width: 100 },
                                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                                    //myself.CompanyId = ko.observable(entity.CompanyId);
                                    //myself.CompanyName = ko.observable(entity.CompanyName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedDatas) {
                                    line.EmployeeId(selectedData.EmployeeId);
                                    line.EmployeeName(selectedData.EmployeeName);
                                    line.InvOrganizationCode(selectedData.OrganizationCode);
                                    line.InvOrganizationName(selectedData.OrganizationName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.EmployeeId(null);
                                        line.EmployeeName(null);
                                        line.InvOrganizationCode(null);
                                        line.InvOrganizationName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeEmployeeEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.EmployeeId(null);
                                line.EmployeeName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.EmployeeId(response.data[0].EmployeeId);
                                    line.EmployeeName(response.data[0].EmployeeName);
                                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                                    line.InvOrganizationName(response.data[0].OrganizationName);
                                } else {
                                    self.selectEmployeeEvent(line, conditions);
                                }
                            } else {
                                line.EmployeeId(null);
                                line.EmployeeName(null);
                                line.InvOrganizationCode(null);
                                line.InvOrganizationName(null);
                                app.message("您输入的值不存在，请重新输入");
                            }
                        }
                        catch (e) {
                            app.message(e);
                        } finally {
                            app.loading(false);
                        }
                    }
                }
                //选择用户（权限用户选择）
                {
                    //获取执行人
                    self.selectAuthorEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "选择用户",
                                searchField: "姓名",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "姓名", width: 100 },
                                        { name: "UserName", description: "部门名称", width: 100 }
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
                                    line.UserId(selectedData.UserId);
                                    line.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.UserId(null);
                                        line.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeAuthorEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions
                                }
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.selectAuthorEvent(line, conditions);
                                }
                            } else {
                                line.UserId(null);
                                line.UserName(null);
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

        };
        return SalarySolutionViewModel;
    });
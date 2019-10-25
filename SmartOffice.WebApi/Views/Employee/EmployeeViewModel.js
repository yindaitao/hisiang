require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        EmployeeModel: "Views/Models/EmployeeModel",
    },
});
define(['Enumerator', 'EmployeeModel'],
    function (Enumerator, EmployeeModel) {
        var EmployeeViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "EmployeeInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new EmployeeModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Employee = new myModel.Employee({});

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);
            

            //列表1(教育)
            self.EmployeeLineGridView = new MagicBox.GridView();

            ////列表2(工作)
            self.EmployeeLineGridView1 = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Employee, "", self.Employee);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "EmployeeId", Operation: "EQUAL", ConditionValue: options.baseObject.EmployeeId() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Employee, response.data[0], self.Employee);
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                    }

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.EmployeeLineGridView.initializer({
                            objectName: "EmployeeLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.EmployeeEduLine,
                            models: self.Employee.EmployeeEduLines,
                        });

                        //gridView1 初始化
                        self.EmployeeLineGridView1.initializer({
                            objectName: "EmployeeLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.EmployeeWorkingLine,
                            models: self.Employee.EmployeeWorkingLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.EmployeeLineGridView.loading();
                            if (flagData() === true && State === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/


            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.EmployeeClose(args);
                        }
                    });
                }
                else {
                    app.EmployeeClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.Activated("Yes");
            };

            //事件处理
            {

                //删除事件
                self.deleteEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Employee.UIStatus("Delete");
                                self.saveEvent();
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
                        if (Common.Utilities.isEmpty(self.Employee.EmployeeId())) {
                            app.message("请输入员工工号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Employee.EmployeeName())) {
                            app.message("请输入员工姓名");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Employee.EmployeeEduLines().push(line);
                        });


                        Common.Utilities.ajax("api/Employee/Save", ko.toJSON(self.Employee),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Employee, response.data, self.Employee);
                                    self.Employee.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Employee(response.data));
                                        self.isSave(false);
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
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Employee, "", self.Employee);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList = [];

                    //添加行
                    self.newLineEvent = function () {
                        console.log("1111111");
                        //console.log(self.EmployeeLineGridView.addRow());
                        try {
                            self.EmployeeLineGridView.addRow({
                                EmployeeId: self.Employee.EmployeeId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeEduLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeEduLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.EmployeeLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Employee.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.EmployeeLineGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                    //上传文件
                    self.uploadComplatedEvent = function (line, fileObject) {
                        try {
                            var files = "";
                            line.Imgs(files + fileObject[0].filePath);
                            line.ImgName(files + fileObject[0].rawFileName);
                        } catch (e) {
                            app.message(e);
                        }
                    };
                }
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        console.log("1111111");
                        //console.log(self.EmployeeLineGridView.addRow());
                        try {
                            self.EmployeeLineGridView1.addRow({
                                EmployeeId: self.Employee.EmployeeId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.EmployeeLineGridView1.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Employee.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.EmployeeLineGridView1
                                .deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }
            }

        };
        return EmployeeViewModel;
    });
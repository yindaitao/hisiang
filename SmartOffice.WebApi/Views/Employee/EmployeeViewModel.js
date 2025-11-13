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

            //列表2(工作)
            self.EmployeeLineGridView1 = new MagicBox.GridView();

            //列表3(薪资)
            self.EmployeeSalaryGridView = new MagicBox.GridView();

            //列表4(薪资变动日志)
            self.EmployeeSalaryChangeGridView = new MagicBox.GridView();

            var flagData = ko.observable(false);
            self.superUser = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/
                    if (app.user.userType() === "Manager") {
                        self.superUser = ko.observable(true);
                    }
                    //初始化数据
                    {
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Employee, "", self.Employee);
                                    flagData(true);
                                }
                                break;
                            case "Copy"://复制来的
                                {
                                    Common.Utilities.InitNewObject(myModel.Employee, ko.toJS(options.baseObject), self.Employee);
                                    self.Employee.CompanyId(app.user.company());
                                    self.Employee.UIStatus("New");
                                    self.Employee.Activated("Yes");
                                    self.Employee.CreatorId(app.user.userId());
                                    self.Employee.Creator(app.user.userName());
                                    self.Employee.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                                    self.Employee.CompanyName(app.user.companyname());
                                    self.Employee.EmployeeId(null);
                                    self.Employee.EmployeeName(null);
                                    self.Employee.ForeignName(null);
                                    self.Employee.Mobile1(null);
                                    self.Employee.Account(null);
                                    self.Employee.OfficeEmail(null);
                                    self.Employee.Updator(null);
                                    self.Employee.UpdateDate(null);
                                    for (var i = 0; i < self.Employee.EmployeeWorkingLines().length; i++) {
                                        self.Employee.EmployeeWorkingLines()[i].UIStatus("New");
                                    }
                                    for (var i = 0; i < self.Employee.EmployeeEduLines().length; i++) {
                                        self.Employee.EmployeeEduLines()[i].UIStatus("New");
                                    }
                                    for (var i = 0; i < self.Employee.EmployeeSalaryChangeLogs().length; i++) {
                                        self.Employee.EmployeeSalaryChangeLogs()[i].UIStatus("New");
                                    }
                                    for (var i = 0; i < self.Employee.EmployeeSalarys().length; i++) {
                                        self.Employee.EmployeeSalarys()[i].UIStatus("New");
                                    }
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    dataloading();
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

                        //gridView 初始化
                        self.EmployeeSalaryGridView.initializer({
                            objectName: "EmployeeSalaryGridView",
                            tableId: self.modelId + "-Salary-gridview",
                            isNavigator: false,
                            model: myModel.EmployeeSalary,
                            models: self.Employee.EmployeeSalarys,
                        });

                        //gridView 初始化（薪资变动）
                        self.EmployeeSalaryChangeGridView.initializer({
                            objectName: "EmployeeSalaryChangeGridView",
                            tableId: self.modelId + "-SalaryChange-gridview",
                            isNavigator: false,
                            model: myModel.EmployeeSalaryChangeLog,
                            models: self.Employee.EmployeeSalaryChangeLogs
                        });

                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State1 = self.EmployeeLineGridView.loading();
                            var State2 = self.EmployeeLineGridView1.loading();
                            var State3 = self.EmployeeSalaryGridView.loading();
                            if (flagData() === true && State1 === false && State2 === false && State3 === false) {
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
                        /*=================================================================================*/
                        //TODO
                        //监控子表集合，判断是否有删除行的行为
                        {
                            //总计金额
                            ko.computed(function () {
                                //if (Common.Utilities.isEmpty(self.Employee.ComapnyAge()) || self.Employee.UIStatus() === "New") {
                                if (!Common.Utilities.isEmpty(self.Employee.StartDate())) {
                                    if (self.Employee.EmployeeStatus() === "LeaveJob" || self.Employee.EmployeeStatus() === "LeaveJobWaitSalary") {
                                        if (!Common.Utilities.isEmpty(self.Employee.TermDate())) {
                                            var Leavetime = new Date(self.Employee.TermDate()).valueOf() - new Date(self.Employee.StartDate()).valueOf();
                                            self.Employee.ComapnyAge(parseFloat(Leavetime / (60 * 60 * 1000 * 24 * 365)).toFixed(1));
                                            console.log(Leavetime + "..." + self.Employee.ComapnyAge());
                                        }
                                    } else {
                                        var time = new Date().valueOf() - new Date(self.Employee.StartDate()).valueOf();
                                        self.Employee.ComapnyAge(parseFloat(time / (60 * 60 * 1000 * 24 * 365)).toFixed(1));
                                        console.log(time + "..." + self.Employee.ComapnyAge());
                                    }
                                }
                                // }
                                //计算年龄
                                if (!Common.Utilities.isEmpty(self.Employee.Birthday())) {
                                    var strBirthdayArr = self.Employee.Birthday().split("-");
                                    var birthYear = strBirthdayArr[0];
                                    var birthMonth = strBirthdayArr[1];
                                    var birthDay = strBirthdayArr[2];

                                    var d = new Date();
                                    var nowYear = d.getFullYear();
                                    var nowMonth = d.getMonth() + 1;
                                    var nowDay = d.getDate();

                                    if (nowYear === birthYear) {
                                        self.Employee.Age(0);//同年 则为0岁
                                    }
                                    else {
                                        var ageDiff = nowYear - birthYear; //年之差
                                        if (ageDiff > 0) {
                                            if (nowMonth === birthMonth) {
                                                var dayDiff = nowDay - birthDay;//日之差
                                                if (dayDiff < 0) {
                                                    self.Employee.Age(ageDiff - 1);
                                                }
                                                else {
                                                    self.Employee.Age(ageDiff);
                                                }
                                            }
                                            else {
                                                var monthDiff = nowMonth - birthMonth;//月之差
                                                if (monthDiff < 0) {
                                                    self.Employee.Age(ageDiff - 1);
                                                }
                                                else {
                                                    self.Employee.Age(ageDiff);
                                                }
                                            }
                                        }
                                        else {
                                            self.Employee.Age(0);
                                        }
                                    }
                                }
                            });
                        }

                        /*-------------------------------------------------------------*/
                        //TODO
                    }

                    /*-------------------------------------------------------------*/
                    //TODO
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*=================================================================================================*/

            var dataloading = function (value) {
                var employee = "";
                if (Common.Utilities.isEmpty(options.from)) {
                    employee = value ? value : options.baseObject.EmployeeId();
                } else if (options.from === "EmployeeList") {
                    employee = value ? value : options.baseObject.EmployeeId;
                }
                var criteria = {
                    type: "Search",
                    Parameter: {
                        Conditions: [
                            { FieldName: "EmployeeId", Operation: "EQUAL", ConditionValue: employee, Relationship: "AND"}
                        ]
                    }
                };
                Common.Utilities.ajax("api/Employee/GetRecords", JSON.stringify(criteria), function (response) {
                    if (response.RecordCount >= 1) {
                        Common.Utilities.InitNewObject(myModel.Employee, response.data[0], self.Employee);
                    }
                    flagData(true);
                }, function (error) {
                    flagData(false);
                    app.message(error);
                });
            };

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
                bindUIModel.Activated("Yes");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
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
                        if (Common.Utilities.isEmpty(self.Employee.Account())) {
                            app.message("请输入登录账户");
                            return false;
                        }
                        //判断私人记账选择是，挂账用户不能为空
                        if (self.Employee.PrivateRequest() == "Yes") { 
                            if (Common.Utilities.isEmpty(self.Employee.BelongToUserName()) || Common.Utilities.isEmpty(self.Employee.BelongToUserId())) {
                                app.message("私人记账 请录入挂账用户！");
                                return false;
                            }
                        }
                        //子对象删除行处理
                        DeleteDataList1.forEach(function (line) {
                            self.Employee.EmployeeEduLines().push(line);
                        });
                        //子对象删除行处理
                        DeleteDataList2.forEach(function (line) {
                            self.Employee.EmployeeWorkingLines().push(line);
                        });
                        //子对象删除行处理
                        DeleteDataList3.forEach(function (line) {
                            self.Employee.EmployeeSalarys().push(line);
                        });

                        Common.Utilities.ajax("api/Employee/Save", ko.toJSON(self.Employee),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    var Suatus = self.Employee.UIStatus();
                                    dataloading(response.data.EmployeeId);
                                    DeleteDataList = [];
                                    Common.Utilities.InitNewObject(myModel.Employee, response.data, self.Employee);
                                   
                                    toastr.success('保存成功!');
                                    app.loading(false);
                                    if (options.callback) {
                                        options.callback();
                                    }
                                    //提示关注公众号二维码
                                    if (!Common.Utilities.isEmpty(response.data.UserId) && Suatus === 'New') {
                                        app.message("是否生成关注公众号的二维码？", "YesNo", function (result) {
                                            if (result) {
                                                self.GetQrCodeImg(response.data.UserId);
                                            }
                                        });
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

                //生成关注公众号二维码
                self.GetQrCodeImg = function (userid) {
                    Common.Utilities.ajax("api/WeChat/FollowQRCodeByUserId", JSON.stringify(userid), function (response) {
                        if (response.RecordCount === 1) {
                            Common.Utilities.ajax("api/Employee/GetDefaultPassword", JSON.stringify(userid), function (ret) {
                                if (ret.RecordCount > 0) {
                                    var Content = {
                                        Account: ko.observable(self.Employee.Account()),
                                        DefaultPassword: ko.observable(ret.data)
                                    };
                                    self.OpenQrcodeForm(response.data, Content);
                                } else {
                                    toastr.error("获取二维码数据失败");
                                }
                            }, function (err) {
                                toastr.error("获取默认密码失败");
                            });
                        }
                    }, function (err) {
                        toastr.error("获取二维码数据失败");
                    });
                };

                //打开二维码窗体
                self.OpenQrcodeForm = function (Url, DefaultPassword) {
                    var htmlContent = Common.Utilities.getHtmlString("Platform/QRCode.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = self.modelId;
                    htmlContent = htmlContent.replace(reg, newString);

                    var args = {
                        init: {
                            title: "二维码信息",
                            htmlContent: htmlContent,
                            data: {
                                intvalue: -1,
                                QRCodeURL: ko.observable(Url),
                                IsShowPswd: ko.observable(true),
                                Content: ko.observable(DefaultPassword)
                            },
                            initialize: function (msgSelf) {
                                var _self = msgSelf;
                                _self.intvalue = setInterval(function () {
                                    try {
                                        Common.Utilities.ajax("api/User/GetOpenId", JSON.stringify(userid), function (result) {
                                            if (Common.Utilities.isEmpty(result) === false) {
                                                clearInterval(_self.intvalue);
                                                _self.closing();
                                            }
                                        });
                                    }
                                    catch (e) {
                                        clearInterval(_self.intvalue);
                                        _self.closing();
                                    }
                                }, 1000);
                            }
                        },
                        bindEventHandle: {
                            close: function (theself) {
                                clearInterval(theself.self.intvalue);
                            }
                        }
                    };
                    Common.message.ShowCustomer(app, args);
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Employee, "", self.Employee);
                    } catch (e) {
                        app.message(e);
                    }
                };
                //复制
                self.copyEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Copy",
                            BusinessObjectName: "Employee",
                            BusinessObjectType: EmployeeViewModel,
                            html: "Views/Employee/Employee.html",
                            Models: self.Models,
                            baseObject: self.Employee,
                            callback: function () {
                                options.callback();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
                //gridview添加行删除行处理
                {
                    //被删除行的集合
                    var DeleteDataList1 = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.EmployeeLineGridView.addRow({
                                EmployeeId: self.Employee.EmployeeId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeEduLines().concat(DeleteDataList1)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeEduLines().concat(DeleteDataList1)),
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
                                DeleteDataList1.push(line);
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

                //gridview2（工作经历）
                {
                    //被删除行的集合
                    var DeleteDataList2 = [];

                    //添加行
                    self.newLineEvent1 = function () {
                        try {
                            self.EmployeeLineGridView1.addRow({
                                EmployeeId: self.Employee.EmployeeId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList2)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList2)),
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
                                DeleteDataList2.push(line);
                                self.Employee.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.EmployeeLineGridView1.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview3（薪资）
                {
                    //被删除行的集合
      var DeleteDataList3 = [];

                    //添加行
                    self.newLineEventSalary = function () {
                        try {
                            self.EmployeeSalaryGridView.addRow({
                                EmployeeId: self.Employee.EmployeeId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeSalarys().concat(DeleteDataList3)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeSalarys().concat(DeleteDataList3)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行
                    self.deleteLineEventSalary = function () {
                        try {
                            var line = self.EmployeeSalaryGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList3.push(line);
                                self.Employee.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.EmployeeSalaryGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }



                //银行水单上传文件
                self.bankCardUploadComplatedEvent = function (fileObject) {
                    try {
                        self.Employee.BankCardAttachment(fileObject[0].filePath);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //漏斗选择器
            {
                /////////////岗位/////////////////////////////////////////////////////////
                {
                    //岗位
                    self.selectJobTitleEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Role/GetRecords",
                                isSingle: true,
                                title: "岗位",
                                searchField: "岗位",
                                primaryKey: "Name",
                                init: {
                                    fields: [
                                        { name: "Code", description: "岗位编码", width: 80 },
                                        { name: "Name", description: "岗位名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.Code = ko.observable(entity.Code);
                                    myself.Name = ko.observable(entity.Name);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.RoleId(selectedData.Code);
                                    obj.JobTitle(selectedData.Name);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.RoleId(null);
                                        obj.JobTitle(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeJobTitleEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.RoleId(null);
                                obj.JobTitle(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Role/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.RoleId(response.data[0].Code);
                                    obj.JobTitle(response.data[0].Name);
                                } else {
                                    self.selectJobTitleEvent(obj, conditions);
                                }
                            } else {
                                obj.RoleId(null);
                                obj.JobTitle(null);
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

                /////////////汇报对象/////////////////////////////////////////////////////////
                {
                    //汇报对象
                    self.selectSuperiorNameEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "汇报对象",
                                searchField: "汇报对象",
                                primaryKey: "EmployeeName",
                                init: {
                                    fields: [
                                        { name: "EmployeeId", description: "工号", width: 80 },
                                        { name: "EmployeeName", description: "姓名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SuperiorId(selectedData.EmployeeId);
                                    obj.SuperiorName(selectedData.EmployeeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SuperiorId(null);
                                        obj.SuperiorName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSuperiorNameEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SuperiorId(null);
                                obj.SuperiorName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "EmployeeName", Operation: "CONTAIN", ConditionValue: value }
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
                                    obj.SuperiorId(response.data[0].EmployeeId);
                                    obj.SuperiorName(response.data[0].EmployeeName);
                                    if (selectedData.Type === "BackupCash") {
                                        obj.IsPettyCash("Yes");
                                    } else {
                                        obj.IsPettyCash("No");
                                    }
                                } else {
                                    self.selectSuperiorNameEvent(obj, conditions);
                                }
                            } else {
                                obj.SuperiorId(null);
                                obj.SuperiorName(null);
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

                {
                    //汇报对象
                    self.selectBankEvent = function (obj, conditions) {
                        try {
                            var args = {
                                url: "api/AccountBank/GetRecords",
                                isSingle: true,
                                title: "开户行",
                                searchField: "开户行",
                                primaryKey: "BankName",
                                init: {
                                    fields: [
                                        { name: "BankName", description: "开户行", width: 280 },
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.BankName = ko.observable(entity.BankName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BankName(selectedData.BankName);
                                },
                                noSelectedValueCallBack: function () {
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeBankEvent = function (obj, value) {
                        try {
                            app.loading(true);
                            var conditions = [
                                { FieldName: "BankName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountBank/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.Employee.BankName(response.data[0].BankName);
                                } else {
                                    self.selectBankEvent(obj, conditions);
                                }
                            } else {
                                obj.Employee.BankName(null);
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
                /////////////用户编码/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "用户编码",
                                searchField: "用户编码",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserCode", description: "用户编码", width: 80 },
                                        { name: "UserName", description: "用户名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(entity.UserId);
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.UserId(selectedData.UserId);
                                    obj.UserName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.UserId(null);
                                        obj.UserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.UserId(null);
                                obj.UserName(null);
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
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.UserId(response.data[0].UserId);
                                    obj.UserName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.UserId(null);
                                obj.UserName(null);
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

                /////////////选择挂账用户/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserEvent1 = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },

                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Employee/GetRecords",
                                isSingle: true,
                                title: "用户编码",
                                searchField: "用户编码",
                                primaryKey: "EmployeeId",
                                init: {
                                    fields: [
                                        { name: "EmployeeId", description: "用户编码", width: 80 },
                                        { name: "EmployeeName", description: "用户名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.EmployeeId = ko.observable(entity.EmployeeId);
                                    myself.EmployeeName = ko.observable(entity.EmployeeName);
                                    //myself.UserName = ko.observable(entity.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.BelongToUserId(selectedData.EmployeeId);
                                    obj.BelongToUserName(selectedData.EmployeeName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.BelongToUserId(null);
                                        obj.BelongToUserName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserEvent1 = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.BelongToUserId(null);
                                obj.BelongToUserName(null);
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
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.BelongToUserId(response.data[0].EmployeeId);
                                    obj.BelongToUserName(response.data[0].EmployeeName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.BelongToUserId(null);
                                obj.BelongToUserName(null);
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

                /////////////所属公司/////////////////////////////////////////////////////////
                {
                    //所属公司
                    self.selectCompanyEvent = function (obj) {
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
                                        { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B" }
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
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
                                        obj.InvCompanyId(line.code());
                                        obj.InvCompanyName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择公司
                    self.changeCompanyEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                            return;
                        }
                    }
                }

                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/AccountingCompany/GetRecords",
                                isSingle: true,
                                title: "所属公司",
                                searchField: "所属公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "所属公司名称", width: 250 },
                                        { name: "FSType", description: "财务系统", width: 100 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ACCode = ko.observable(entity.ACCode);
                                    myself.ACName = ko.observable(entity.ACName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                    myself.FSType = ko.observable(entity.FSType);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.InvCompanyId(selectedData.ACCode);
                                    obj.InvCompanyName(selectedData.ACName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.InvCompanyId(null);
                                        obj.InvCompanyName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ACName", Operation: "CONTAIN", ConditionValue: value }
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/AccountingCompany/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.InvCompanyId(response.data[0].ACCode);
                                    obj.InvCompanyName(response.data[0].ACName);
                                } else {
                                    self.selectCompanyEvent(obj, conditions);
                                }
                            } else {
                                obj.InvCompanyId(null);
                                obj.InvCompanyName(null);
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


                /////////////所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectDepartmentEvent = function (obj) {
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
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                                        //{ FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                                    ],
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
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
                                        obj.OrganizationCode(line.code());
                                        obj.OrganizationName(line.name());
                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //清理选择部门
                    self.changeDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.Employee.OrganizationCode(null);
                            obj.Employee.OrganizationName(null);
                            return;
                        }
                        app.loading(true);
                        var conditions = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value }
                        ];
                        //获取执行人
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: conditions,
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        if (response.RecordCount >= 1) {
                            if (response.RecordCount === 1) {
                                obj.Employee.OrganizationCode(response.data[0].Code);
                                obj.Employee.OrganizationName(response.data[0].Name);
                                app.loading(false);
                            } else {
                                self.selectDepartmentEvent(obj, conditions);
                            }
                        } else {
                            obj.Employee.OrganizationCode(null);
                            obj.Employee.OrganizationName(null);
                            app.message("您输入的值不存在，请重新输入");
                        }
                    }
                }

                //行选择
                {

                    /////////////工资项目/////////////////////////////////////////////////////////
                    {
                        //获取执行人
                        self.selectedSalaryItemEvent = function (line, conditions) {
                            try {
                                var conds = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                ];
                                if (conditions > 0) {
                                    conds = conditions;
                                }
                                var args = {
                                    url: "api/SalaryBaseItem/GetRecords",
                                    isSingle: true,
                                    title: "薪资项目",
                                    searchField: "名称",
                                    primaryKey: "SBIName",
                                    init: {
                                        fields: [
                                            { name: "Name", description: "名称", width: 150 },
                                        ]
                                    },
                                    model: function (entity) {
                                        var myself = this;
                                        myself.Choosed = ko.observable(false);
                                        myself.Code = ko.observable(entity.Code);
                                        myself.Name = ko.observable(entity.Name);
                                    },
                                    searchCriteria: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conds
                                    },
                                    selectedCallBack: function (selectedData) {
                                        line.SBICode(selectedData.Code);
                                        line.SBIName(selectedData.Name);
                                    },
                                    noSelectedValueCallBack: function () {
                                        if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                            line.SBICode(null);
                                            line.SBIName(null);
                                        }
                                    }
                                };
                                Common.ChooseFormList.show(app, args);
                            } catch (e) {
                                app.message(e);
                            }
                        };

                        //执行人的值改变时触发
                        self.changeSalaryItemEvent = function (line, value) {
                            try {
                                if (Common.Utilities.isEmpty(value)) {
                                    line.SBICode(null);
                                    line.SBIName(null);
                                    return;
                                }
                                app.loading(true);
                                var conditions = [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Name", Operation: "CONTAIN", ConditionValue: value },
                                ];
                                //获取执行人
                                var criteria = {
                                    type: "Search",
                                    Parameter: {
                                        LoadChildren: "NoLoad",
                                        Conditions: conditions,
                                    },
                                };
                                var response = Common.Utilities.ajaxAsync("api/Vat/GetRecords", criteria);
                                if (response.RecordCount >= 1) {
                                    if (response.RecordCount === 1) {
                                        line.SBICode(response.data[0].Code);
                                        line.SBIName(response.data[0].Name);
                                    } else {
                                        self.selectedSalaryItemEvent(line, conditions);
                                    }
                                } else {
                                    line.SBICode(null);
                                    line.SBIName(null);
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

                }
            }

        };
        return EmployeeViewModel;
    });
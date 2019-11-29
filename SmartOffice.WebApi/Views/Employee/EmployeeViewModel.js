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
                                LineNum: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList1)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Employee.EmployeeWorkingLines().concat(DeleteDataList1)),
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
                                DeleteDataList1.push(line);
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
                                    //myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.RoleId(selectedData.Code);
                                    obj.JobTitle(selectedData.Name);
                                    //if (selectedData.Type === "BackupCash") {
                                    //    obj.IsPettyCash("Yes");
                                    //} else {
                                    //    obj.IsPettyCash("No");
                                    //}
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        //obj.CostTypeCode(null);
                                        //obj.CostTypeName(null);
                                        //obj.IsPettyCash(null);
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
                                //obj.IsPettyCash(null);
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
                            //if (response.RecordCount >= 1) {
                            //    if (response.RecordCount === 1) {
                            //        obj.CostTypeCode(response.data[0].Code);
                            //        obj.CostTypeName(response.data[0].Name);
                            //        if (selectedData.Type === "BackupCash") {
                            //            obj.IsPettyCash("Yes");
                            //        } else {
                            //            obj.IsPettyCash("No");
                            //        }
                            //    } else {
                            //        self.selectCostTypeNameEvent(obj, conditions);
                            //    }
                            //} else {
                            //    obj.CostTypeCode(null);
                            //    obj.CostTypeName(null);
                            //    obj.IsPettyCash(null);
                            //    app.message("您输入的值不存在，请重新输入");
                            //}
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
                                    //myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SuperiorId(selectedData.EmployeeId);
                                    obj.SuperiorName(selectedData.EmployeeName);
                                    //if (selectedData.Type === "BackupCash") {
                                    //    obj.IsPettyCash("Yes");
                                    //} else {
                                    //    obj.IsPettyCash("No");
                                    //}
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SuperiorId(null);
                                        obj.SuperiorName(null);
                                        //obj.IsPettyCash(null);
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
                                //obj.IsPettyCash(null);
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
                            var response = Common.Utilities.ajaxAsync("api/Employee/GetRecords", criteria);
                            //if (response.RecordCount >= 1) {
                            //    if (response.RecordCount === 1) {
                            //        obj.CostTypeCode(response.data[0].Code);
                            //        obj.CostTypeName(response.data[0].Name);
                            //        if (selectedData.Type === "BackupCash") {
                            //            obj.IsPettyCash("Yes");
                            //        } else {
                            //            obj.IsPettyCash("No");
                            //        }
                            //    } else {
                            //        self.selectCostTypeNameEvent(obj, conditions);
                            //    }
                            //} else {
                            //    obj.CostTypeCode(null);
                            //    obj.CostTypeName(null);
                            //    obj.IsPettyCash(null);
                            //    app.message("您输入的值不存在，请重新输入");
                            //}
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
                                title: "记账公司",
                                searchField: "记账公司名称",
                                primaryKey: "ACName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "简称", width: 100 },
                                        { name: "ACName", description: "记账公司名称", width: 250 },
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
                            var response = Common.Utilities.ajaxAsync("api/CostType/GetRecords", criteria);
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
                    }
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
                            obj.OrganizationCode(null);
                            obj.OrganizationName(null);
                            return;
                        }
                    }
                }
            }

        };
        return EmployeeViewModel;
    });
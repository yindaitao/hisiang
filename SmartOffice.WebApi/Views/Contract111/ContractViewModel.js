require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ContractModel: "Views/Models/ContractModel",
    },
});
define(['Enumerator', 'ContractModel'],
    function (Enumerator, ContractModel) {
        var ContractViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ContractInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ContractModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Contract = new myModel.Contract({});

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);
            

            //列表1(教育)
            self.ContractLineGridView = new MagicBox.GridView();

            ////列表2(工作)
            self.ContractLineGridView1 = new MagicBox.GridView();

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
                                    CreateNewObject(myModel.Contract, "", self.Contract);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "ContractId", Operation: "EQUAL", ConditionValue: options.baseObject.ContractId() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Contract/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Contract, response.data[0], self.Contract);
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
                        self.ContractLineGridView.initializer({
                            objectName: "ContractLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.ContractEduLine,
                            models: self.Contract.ContractEduLines,
                        });

                        //gridView1 初始化
                        self.ContractLineGridView1.initializer({
                            objectName: "ContractLineGridView1",
                            tableId: self.modelId + "-gridview1",
                            isNavigator: false,
                            model: myModel.ContractWorkingLine,
                            models: self.Contract.ContractWorkingLines,
                        });


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State = self.ContractLineGridView.loading();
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
                            app.ContractClose(args);
                        }
                    });
                }
                else {
                    app.ContractClose(args);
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
                                self.Contract.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.Contract.ContractId())) {
                            app.message("请输入员工工号");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Contract.ContractName())) {
                            app.message("请输入员工姓名");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Contract.ContractEduLines().push(line);
                        });


                        Common.Utilities.ajax("api/Contract/Save", ko.toJSON(self.Contract),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Contract, response.data, self.Contract);
                                    self.Contract.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Contract(response.data));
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
                        CreateNewObject(myModel.Contract, "", self.Contract);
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
                        //console.log(self.ContractLineGridView.addRow());
                        try {
                            self.ContractLineGridView.addRow({
                                ContractId: self.Contract.ContractId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Contract.ContractEduLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Contract.ContractEduLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.ContractLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Contract.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ContractLineGridView.deleteRow();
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
                        //console.log(self.ContractLineGridView.addRow());
                        try {
                            self.ContractLineGridView1.addRow({
                                ContractId: self.Contract.ContractId(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Contract.ContractWorkingLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Contract.ContractWorkingLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent1 = function () {
                        try {
                            var line = self.ContractLineGridView1.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Contract.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ContractLineGridView1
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
                                url: "api/Contract/GetRecords",
                                isSingle: true,
                                title: "汇报对象",
                                searchField: "汇报对象",
                                primaryKey: "ContractName",
                                init: {
                                    fields: [
                                        { name: "ContractId", description: "工号", width: 80 },
                                        { name: "ContractName", description: "姓名", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ContractId = ko.observable(entity.ContractId);
                                    myself.ContractName = ko.observable(entity.ContractName);
                                    //myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.SuperiorId(selectedData.ContractId);
                                    obj.SuperiorName(selectedData.ContractName);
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
                            var response = Common.Utilities.ajaxAsync("api/Contract/GetRecords", criteria);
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
                                    myself.UserCode = ko.observable(entity.UserCode);
                                    myself.UserName = ko.observable(entity.UserName);
                                    //myself.Type = ko.observable(entity.Type);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.UserId(selectedData.UserCode);
                                    obj.UserName(selectedData.UserName);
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
                    self.changeUserEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.UserId(null);
                                obj.UserName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/User/GetRecords", criteria);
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
                                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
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
        return ContractViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ProjectModel: "Views/Models/ProjectModel",
    },
});
define(['Enumerator', 'ProjectModel'],
    function (Enumerator, ProjectModel) {
        return function ProjectViewModel(app, options) {
            var self = this;

            //模块信息
            self.myName = "Projectinfo";

            //模块Id
            self.modelId = options.modelId;

            //业务 Model
            var myModel = new ProjectModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //项目
            self.Project = new myModel.Project({});

            //列表-运维
            self.ProjectDevloperGridView = new MagicBox.GridView();

            //列表-目标用户
            self.ProjectUserGridView = new MagicBox.GridView();

            //初始化
            self.initialize = function () {
                try {
                    var flagData = ko.observable(false);

                    /*-------------------------------------------------------------*/
                    if (options.Method !== "New") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                Conditions: [
                                    { FieldName: "ProjectId", Operation: "EQUAL", ConditionValue: options.baseObject.ProjectId() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/Project/GetProjects", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Project, response.data[0], self.Project);
                            }
                            flagData(true);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.Project, "", self.Project);
                        flagData(true);
                    }


                    /*=================================================================================*/
                    //gridView 初始化 运维
                    self.ProjectDevloperGridView.initializer({
                        objectName: "ProjectDevloperGridView",
                        tableId: self.modelId + "-Devloper-gridview",
                        isNavigator: false,
                        model: myModel.ProjectEngineer,
                        models: self.Project.ProjectEngineers,
                    });

                    //gridView 初始化 目标用户
                    self.ProjectUserGridView.initializer({
                        objectName: "ProjectUserGridView",
                        tableId: self.modelId + "-User-gridview",
                        model: myModel.ProjectUser,
                        models: self.Project.ProjectUsers,
                        isNavigator: false,
                    });


                    //gridView 加载数据状态
                    ko.computed(function () {
                        var state1 = self.ProjectDevloperGridView.loading();
                        var state2 = self.ProjectUserGridView.loading();
                        if (flagData() === true && state1 === false && state2 === false) {
                            if ((self.Project.Activated() === "No")
                            ) {
                                self.OrderEdit(true);
                            } else {
                                self.OrderEdit(false);
                            }

                            app.loading(false);
                        }
                        else {
                            app.loading(true);
                        }
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            }

            //对象关闭
            self.closing = function () {
                try {
                    var args = {
                        modelId: self.modelId,
                    };
                    if (self.isSave()) {
                        app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                            if (result) {
                                app.ProjectClose(args);
                            }
                        });
                    }
                    else {
                        app.ProjectClose(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            };

            /*=====================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.Activated("Yes");
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }

            //事件
            {
                //添加
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Project, "", self.Project);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //删除
                self.deleteEvent = function () {
                    try {
                        app.message("确认要删除此数据？", "YesNo", function (result) {
                            if (result) {
                                self.Project.UIStatus("Delete");
                                self.saveEvent();
                            }
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //保存
                self.saveEvent = function () {
                    try {
                        app.loading(true);
                        if (Common.Utilities.isEmpty(self.Project.ProjectId())) {
                            app.message("项目编号不能为空");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.Project.ProjectName())) {
                            app.message("项目名称不能为空");
                            return;
                        }
                        if (Common.Utilities.isEmpty(self.Project.ManagerId())) {
                            app.message("项目负责人不能为空");
                            return;
                        }

                        if (Common.Utilities.isEmpty(self.Project.Description())) {
                            app.message("基本信息不能为空");
                            return;
                        }        
                      
                       

                        Common.Utilities.ajax("/api/Project/Save", ko.toJSON(self.Project), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Project, response.data, self.Project);
                                if (options.Method === "Search") {
                                    Common.Utilities.InitNewObject(myModel.Project, response.data, options.baseObject);
                                }
                                else {
                                    //保存数据为列表列第一条
                                    options.Models.splice(0, 0, new myModel.Project(response.data));
                                     //保存数据为列表列最后一条
                                    //options.Models.push(new myModel.Project(response.data));
                                    self.newEvent();
                                }
                                app.message("保存成功！");
                            }
                            else {
                                throw response.data;
                            }
                        }, function (e) {
                            app.message(e);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加行-运维
                self.newDevloperLineEvent = function () {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                        ];

                        var args = {
                            url: "api/User/GetUsers",
                            isSingle: false,
                            title: "请选择负责人",
                            searchField: "编码",
                            primaryKey: "UserName",
                            init: {
                                fields: [
                                    { name: "UserId", description: "编码", width: 80 },
                                    { name: "UserName", description: "名称", width: 250 },
                                ]
                            },
                            model: function (User) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.UserId = ko.observable(User.UserId);
                                myself.UserName = ko.observable(User.UserName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {
                                for (var i = 0; i < selectedData.length;i++) {
                                    var lineNum = Common.Utilities.GetNextLineNum(self.Project.ProjectEngineers());
                                    var obj = {
                                        ProjectId: self.Project.ProjectId(),
                                        LineNum: lineNum,
                                        VisOrder: lineNum,
                                        ObjType: self.Project.ObjectType(),
                                        Version: 1,
                                        Remarks: null,
                                        UIStatus: "New",
                                        UserId: selectedData[i].UserId,
                                        UserName: selectedData[i].UserName
                                    };
                                    self.ProjectDevloperGridView.addRow(obj);
                                }                                                             
                            },
                            //noSelectedValueCallBack: function () {
                            //    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                            //        line.UserId(null);
                            //        line.UserName(null);
                            //    }
                            //}
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                    //try {
                    //    var lineNum = Common.Utilities.GetNextLineNum(self.Project.ProjectEngineers());
                    //    var obj = {
                    //        ProjectId: self.Project.ProjectId(),
                    //        LineNum: lineNum,
                    //        VisOrder: lineNum,
                    //        ObjType: self.Project.ObjectType(),
                    //        Version: 1,
                    //        Remarks: null,
                    //        UIStatus: "New"
                    //    };
                    //    self.ProjectDevloperGridView.addRow(obj);
                    //} catch (e) {
                    //    app.message(e);
                    //}
                }

                //删除行-运维
                self.deleteDevloperLineEvent = function () {
                    try {
                        self.ProjectDevloperGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }

                //添加行-目标用户
                self.newUserLineEvent = function () {
                    try {
                        var conds = [
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                        ];

                        var args = {
                            url: "api/User/GetUsers",
                            isSingle: false,
                            title: "请选择负责人",
                            searchField: "编码",
                            primaryKey: "UserName",
                            init: {
                                fields: [
                                    { name: "UserId", description: "编码", width: 80 },
                                    { name: "UserName", description: "名称", width: 250 },
                                ]
                            },
                            model: function (User) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.UserId = ko.observable(User.UserId);
                                myself.UserName = ko.observable(User.UserName);
                            },
                            searchCriteria: {
                                LoadChildren: "NoLoad",
                                Conditions: conds
                            },
                            selectedCallBack: function (selectedData) {                              
                                for (var i = 0; i < selectedData.length; i++) {
                                    var lineNum = Common.Utilities.GetNextLineNum(self.Project.ProjectUsers());
                                    var obj = {
                                        ProjectId: self.Project.ProjectId(),
                                        LineNum: lineNum,
                                        VisOrder: lineNum,
                                        ObjType: self.Project.ObjectType(),
                                        Version: 1,
                                        Remarks: null,
                                        UIStatus: "New",
                                        UserId: selectedData[i].UserId,
                                        UserName: selectedData[i].UserName
                                    };
                                    self.ProjectUserGridView.addRow(obj);
                                }                           
                            },
                            //noSelectedValueCallBack: function () {
                            //    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                            //        line.UserId(null);
                            //        line.UserName(null);
                            //    }
                            //}
                        }
                        Common.ChooseFormList.show(app, args);
                    } catch (e) {
                        app.message(e);
                    }
                    //try {
                    //    var lineNum = Common.Utilities.GetNextLineNum(self.Project.ProjectUsers());
                    //    var obj = {
                    //        ProjectId: self.Project.ProjectId(),
                    //        LineNum: lineNum,
                    //        VisOrder: lineNum,
                    //        ObjType: self.Project.ObjectType(),
                    //        Version: 1,
                    //        Remarks: null,
                    //        UIStatus: "New"
                    //    };
                    //    self.ProjectUserGridView.addRow(obj);
                    //} catch (e) {
                    //    app.message(e);
                    //}
                }

                //删除行-目标用户
                self.deleteUserLineEvent = function () {
                    try {
                        self.ProjectUserGridView.deleteRow();
                    } catch (e) {
                        app.message(e);
                    }
                }

                //获取新编码
                self.getNewProjectCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/Project/GetNewCode", null);
                        self.Project.ProjectId(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

            }

            //漏斗选择框
            {
                //项目负责人
                {
                    //项目负责人
                    self.selectedManagerEvent = function (conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择负责人",
                                searchField: "姓名",
                                primaryKey: "UserId",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "姓名", width: 250 },
                                    ]
                                },
                                model: function (branch) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(branch.UserId);
                                    myself.UserName = ko.observable(branch.UserName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Project.ManagerId(selectedData.UserId);
                                    self.Project.ManagerName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Project.ManagerId(null);
                                        self.Project.ManagerName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //负责人值发生改变时触发
                    self.changeManagerEvent = function (value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                self.Project.ManagerId(null);
                                self.Project.ManagerName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.Project.ManagerId(response.data[0].UserId);
                                    self.Project.ManagerName(response.data[0].UserName);
                                } else {
                                    self.selectedManagerEvent(conditions)
                                }
                            } else {
                                self.Project.ManagerId(null);
                                self.Project.ManagerName(null);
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

                //运维
                {
                    //获取客户负责人(员工)名字
                    self.selectedDevloperLineEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择负责人",
                                searchField: "编码",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (User) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(User.UserId);
                                    myself.UserName = ko.observable(User.UserName);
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
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //员工的值改变时触发
                    self.changeDevloperLineEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.selectedDevloperLineEvent(line, conditions)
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
                    }
                }

                //目标用户
                {
                    //获取客户负责人(员工)名字
                    self.selectedUserLineEvent = function (line, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/User/GetUsers",
                                isSingle: true,
                                title: "请选择负责人",
                                searchField: "编码",
                                primaryKey: "UserName",
                                init: {
                                    fields: [
                                        { name: "UserId", description: "编码", width: 80 },
                                        { name: "UserName", description: "名称", width: 250 },
                                    ]
                                },
                                model: function (User) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.UserId = ko.observable(User.UserId);
                                    myself.UserName = ko.observable(User.UserName);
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
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //员工的值改变时触发
                    self.changeUserLineEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.UserId(null);
                                line.UserName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取分支机构
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    line.UserId(response.data[0].UserId);
                                    line.UserName(response.data[0].UserName);
                                } else {
                                    self.selectedUserLineEvent(line, conditions)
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
                    }
                }

            }
        }
    });
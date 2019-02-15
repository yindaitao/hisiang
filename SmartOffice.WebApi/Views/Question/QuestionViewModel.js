require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        QuestionModel: "Views/Models/QuestionModel",
    },
});
define(['Enumerator', 'QuestionModel'],
    function (Enumerator, QuestionModel) {
        return function QuestionViewModel(app, options) {
            var self = this;

            //模块信息
            self.myName = "Questioninfo";

            //模块Id
            self.modelId = options.modelId;

            //业务 Model
            var myModel = new QuestionModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //项目
            self.Question = new myModel.Question({});

            //紧急等级
            self.EmergencyRatingList = ko.observableArray([
                { Code: 1, Name: 1 },
                { Code: 2, Name: 2 },
                { Code: 3, Name: 3 },
                { Code: 4, Name: 4 },
                { Code: 5, Name: 5 },
                { Code: 6, Name: 6 },
                { Code: 7, Name: 7 },
                { Code: 8, Name: 8 },
                { Code: 9, Name: 9 },
                { Code: 10, Name: 10 },
            ]);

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
                                    { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/Question/GetQuestions", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Question, response.data[0], self.Question);
                            }
                            flagData(true);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.Question, "", self.Question);
                        flagData(true);
                    }



                    //gridView 加载数据状态
                    ko.computed(function () {

                        if (flagData() === true) {
                            //if ((self.Question.Activated() === "No")
                            //) {
                            //    self.OrderEdit(true);
                            //} else {
                            //    self.OrderEdit(false);
                            //}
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
                                app.QuestionClose(args);
                            }
                        });
                    }
                    else {
                        app.QuestionClose(args);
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
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.DiscovererId(app.user.userId());
                bindUIModel.DiscovererName(app.user.userName());
                bindUIModel.DiscoverDatetime((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));

            }

            //事件
            {
                //添加
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Question, "", self.Question);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //删除
                self.deleteEvent = function () {
                    try {
                        app.message("确认要删除此数据？", "YesNo", function (result) {
                            if (result) {
                                self.Question.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.Question.ProjectId())) {
                            app.message("项目不能为空");
                            return;
                        }

                        Common.Utilities.ajax("/api/Question/Save", ko.toJSON(self.Question), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Question, response.data, self.Question);
                                if (options.Method === "Search") {
                                    Common.Utilities.InitNewObject(myModel.Question, response.data, options.baseObject);
                                }
                                else {
                                    //保存数据为列表列第一条
                                    options.Models.splice(0,0 ,new myModel.Question(response.data));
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

                //催办
                self.hastenEvent = function () {
                    try {
                        app.loading(true);
                        Common.Utilities.ajax("/api/Question/Hasten", ko.toJSON(self.Question), function (response) {
                            if (response.RecordCount >= 1) {                            
                                app.message("已发送！");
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
                //已解决
                self.solveEvent = function () {
                    try {
                        self.Question.SolveDatetime((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                        self.Question.Closed("Yes");
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };
                //确认
                self.confirmEvent = function () {
                    try {
                        self.Question.DocStatus("Close");
                        self.saveEvent();
                    } catch (e) {
                        app.message(e);
                    }
                };
            }





            //漏斗选择框
            {
                //项目
                {
                    //项目
                    self.selectProjectEvent = function (conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Project/GetProjects",
                                isSingle: true,
                                title: "请选择项目",
                                searchField: "项目名称",
                                primaryKey: "ProjectName",
                                init: {
                                    fields: [
                                        { name: "ProjectId", description: "编码", width: 80 },
                                        { name: "ProjectName", description: "项目", width: 250 },
                                    ]
                                },
                                model: function (Project) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.ProjectId = ko.observable(Project.ProjectId);
                                    myself.ProjectName = ko.observable(Project.ProjectName);
                                    myself.ProjectManagerId = ko.observable(Project.ManagerId);
                                    myself.ProjectManagerName = ko.observable(Project.ManagerName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    self.Question.ProjectId(selectedData.ProjectId);
                                    self.Question.ProjectName(selectedData.ProjectName);
                                    self.Question.ProjectManagerId(selectedData.ProjectManagerId);
                                    self.Question.ProjectManagerName(selectedData.ProjectManagerName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Question.ProjectId(null);
                                        self.Question.ProjectName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //负责人值发生改变时触发
                    self.changeProjectEvent = function (value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                self.Question.ProjectId(null);
                                self.Question.ProjectName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ProjectName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取项目
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/Project/GetProjects", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    self.Question.ProjectId(response.data[0].ProjectId);
                                    self.Question.ProjectName(response.data[0].ProjectName);
                                } else {
                                    self.selectProjectEvent(conditions)
                                }
                            } else {
                                self.Question.ProjectId(null);
                                self.Question.ProjectName(null);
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

                //提出人
                {
                    //提出人
                    self.selectDiscovererEvent = function (conditions) {
                        try {
                            if (Common.Utilities.isEmpty(self.Question.ProjectId())) {
                                app.message("请先选择项目");
                                return;
                            }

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
                                    self.Question.DiscovererId(selectedData.UserId);
                                    self.Question.DiscovererName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Question.DiscovererId(null);
                                        self.Question.DiscovererName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //负责人值发生改变时触发
                    self.changeDiscovererEvent = function (value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                self.Question.DiscovererId(null);
                                self.Question.DiscovererName(null);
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
                                    self.Question.DiscovererId(response.data[0].UserId);
                                    self.Question.DiscovererName(response.data[0].UserName);
                                } else {
                                    self.selectDiscovererEvent(conditions)
                                }
                            } else {
                                self.Question.DiscovererId(null);
                                self.Question.DiscovererName(null);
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

                //确认人
                {
                    //确认人
                    self.selectConfirmorEvent = function (conditions) {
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
                                title: "请选择确认人",
                                searchField: "编码",
                                primaryKey: "ConfirmorName",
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
                                    self.Question.ConfirmorId(selectedData.UserId);
                                    self.Question.ConfirmorName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        self.Question.ConfirmorId(null);
                                        self.Question.ConfirmorName(null);
                                    }
                                }
                            }
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    }

                    //值改变时触发
                    self.changeConfirmorEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                self.Question.ConfirmorId(null);
                                self.Question.ConfirmorName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "ConfirmorName", Operation: "CONTAIN", ConditionValue: value },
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
                                    self.Question.ConfirmorId(response.data[0].UserId);
                                    self.Question.ConfirmorName(response.data[0].UserName);
                                } else {
                                    self.selectConfirmorEvent(line, conditions)
                                }
                            } else {
                                self.Question.ConfirmorId(null);
                                self.UserName(null);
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

                //解决人
                {
                    //获取客户负责人(员工)名字
                    self.selectSolverEvent = function (line, conditions) {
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
                    self.changeSolverEvent = function (line, value) {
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
                                    self.selectSolverEvent(line, conditions)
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
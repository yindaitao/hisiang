require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ProjectModel: "Views/Models/ProjectModel",
        QuestionModel: "Views/Models/QuestionModel",
        ProjectEventModel: "Views/Models/ProjectEventModel",
        QuestionViewModel: "Views/Question/QuestionViewModel",
        ProjectEventViewModel: "Views/ProjectEvent/ProjectEventViewModel",
    },
});
define(['Enumerator', 'ProjectModel', 'QuestionModel', 'ProjectEventModel', 'QuestionViewModel', 'ProjectEventViewModel'],
    function (Enumerator, ProjectModel, QuestionModel, ProjectEventModel, QuestionViewModel, ProjectEventViewModel) {
        var ProjectViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ProjectInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ProjectModel();

            //Model
            var myProjectEventModel = new ProjectEventModel();
            //绑定对象到UI
            self.ProjectEventList = ko.observableArray();

            //Model
            var myQuestionModel = new QuestionModel();
            //绑定对象到UI
            self.QuestionList = ko.observableArray();


            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //收款核销
            self.Project = new myModel.Project({});

            //列表
            self.ProjectTeamGridView = new MagicBox.GridView();

            //列表
            self.ProjectMilestonesGridView = new MagicBox.GridView();

            //列表
            self.ProjectEventsGridView = new MagicBox.GridView();

            //列表
            self.ProjectTasksGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*-------------------------------------------------------------*/

                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.ProjectTeamGridView.initializer({
                            objectName: "ProjectTeamGridView",
                            tableId: self.modelId + "-teams-gridview",
                            isNavigator: false,
                            model: myModel.ProjectTeam,
                            models: self.Project.ProjectTeams,
                        });

                        //gridView 初始化
                        self.ProjectMilestonesGridView.initializer({
                            objectName: "ProjectMilestonesGridView",
                            tableId: self.modelId + "-milestones-gridview",
                            isNavigator: false,
                            model: myModel.ProjectMilestone,
                            models: self.Project.ProjectMilestones,
                        });

                        //gridView 初始化
                        self.ProjectEventsGridView.initializer({
                            objectName: "ProjectEventsGridView",
                            tableId: self.modelId + "-events-gridview",
                            isNavigator: false,
                        });

                        //gridView 初始化
                        self.ProjectTasksGridView.initializer({
                            objectName: "ProjectTasksGridView",
                            tableId: self.modelId + "-tasks-gridview",
                            isNavigator: false,
                        });
                    }

                    //初始化数据
                    {
                        var flagData = ko.observable(false);

                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Project, "", self.Project);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "PrjCode", Operation: "EQUAL", ConditionValue: options.baseObject.PrjCode() }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Project/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Project, response.data[0], self.Project);
                                            //gridView 加载数据 - 工作任务/问题
                                            self.ProjectEventsGridView.dataLoading({
                                                url: "api/ProjectEvent/GetRecords",
                                                model: myProjectEventModel.ProjectEvent,
                                                models: self.ProjectEventList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "PrjCode", Operation: "EQUAL", ConditionValue: self.Project.PrjCode() }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });

                                            //gridView 加载数据 - 工作任务/问题
                                            self.ProjectTasksGridView.dataLoading({
                                                url: "api/Question/GetRecords",
                                                model: myQuestionModel.Question,
                                                models: self.QuestionList,
                                                data: {
                                                    LoadChildren: "NoLoad",
                                                    Conditions: [
                                                        { FieldName: "PrjCode", Operation: "EQUAL", ConditionValue: self.Project.PrjCode() }
                                                    ],
                                                    Sorts: [
                                                        { FieldName: "DocEntry", type: "Descending" }
                                                    ]
                                                },
                                            });
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }

                        


                        //gridView 加载数据状态
                        ko.computed(function () {
                            var State1 = self.ProjectTeamGridView.loading();
                            var State2 = self.ProjectMilestonesGridView.loading();
                            var State3 = self.ProjectEventsGridView.loading();
                            var State4 = self.ProjectTasksGridView.loading();
                            if (flagData() === true
                                && State1 === false
                                && State2 === false
                                && State3 === false
                                && State4 === false
                            ) {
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
                            app.ProjectClose(args);
                        }
                    });
                }
                else {
                    app.ProjectClose(args);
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
                                self.Project.UIStatus("Delete");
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
                        if (Common.Utilities.isEmpty(self.Project.PrjCode())) {
                            app.message("请输入公司编码");
                            return false;
                        }
                        if (Common.Utilities.isEmpty(self.Project.PrjName())) {
                            app.message("请输入公司名称");
                            return false;
                        }
                        //子对象删除行处理
                        DeleteDataListTeams.forEach(function (line) {
                            self.Project.ProjectTeams().push(line);
                        });
                        //子对象删除行处理
                        DeleteDataListMilestones.forEach(function (line) {
                            self.Project.ProjectMilestones().push(line);
                        });

                        Common.Utilities.ajax("api/Project/Save", ko.toJSON(self.Project),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {
                                    Common.Utilities.InitNewObject(myModel.Project, response.data, self.Project);
                                    self.Project.UIStatus("Modify");
                                    if (options.Method === "Search") {
                                        self.isSave(false);
                                        app.loading(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Project(response.data));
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
                        CreateNewObject(myModel.Project, "", self.Project);
                    } catch (e) {
                        app.message(e);
                    }
                };

                // #region
                //gridview添加行删除行处理 - 项目成员
                {
                    //被删除行的集合
                    var DeleteDataListTeams = [];

                    //添加行
                    self.newLineEvent = function () {
                        try {
                            self.ProjectTeamGridView.addRow({
                                CompanyId: self.Project.CompanyId(),
                                PrjCode: self.Project.PrjCode(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Project.ProjectTeams().concat(DeleteDataListTeams)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Project.ProjectTeams().concat(DeleteDataListTeams)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.ProjectTeamGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataListTeams.push(line);
                                self.Project.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ProjectTeamGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //gridview添加行删除行处理 - 里程碑
                {
                    //被删除行的集合
                    var DeleteDataListMilestones = [];

                    //添加行
                    self.newLineEventMilestones = function () {
                        try {
                            self.ProjectMilestonesGridView.addRow({
                                CompanyId: self.Project.CompanyId(),
                                PrjCode: self.Project.PrjCode(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Project.ProjectMilestones().concat(DeleteDataListMilestones)),
                                VisibleOrder: Common.Utilities.GetNextLineNum(self.Project.ProjectMilestones().concat(DeleteDataListMilestones)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEventMilestones = function () {
                        try {
                            var line = self.ProjectMilestonesGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataListMilestones.push(line);
                                self.Project.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.ProjectMilestonesGridView.deleteRow();
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //gridview添加行删除行处理 - 事件
                {
                    //添加行
                    self.newLineEventProjectEvent = function () {
                        try {

                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEventProjectEvent = function () {
                        try {

                        } catch (e) {
                            app.message(e);
                        }
                    }
                }


                //gridview添加行删除行处理 - 工作任务
                {
                    //添加行
                    self.newLineEventTasks = function () {
                        try {

                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEventTasks = function () {
                        try {

                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                // #endregion 

                //获取一个新编码
                self.getNewCodeEvent = function () {
                    try {
                        var newCcde = Common.Utilities.ajaxAsync("api/Project/GetNewCode", null);
                        self.Project.PrjCode(newCcde);
                    } catch (e) {
                        app.message(e);
                    }
                }

                //上传文件（支付水单）
                self.uploadComplatedEvent = function (fileObject) {
                    try {
                        console.log(fileObject);
                        var att = Common.Utilities.isEmpty(self.Project.Attachments()) ? "" : self.Project.Attachments();
                        var fileString = att + fileObject[0].filePath + "|" + fileObject[0].rawFileName + ",";
                        console.log(fileString);
                        self.Project.Attachments(fileString);
                    } catch (e) {
                        app.message(e);
                    }
                }

                // #region 事件处理
                //添加事件
                self.newProjectEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "ProjectEvent",
                            BusinessObjectType: ProjectEventViewModel,
                            html: "Views/ProjectEvent/ProjectEvent.html",
                            Method: "ProjectEvent",//New And Search
                            Models: self.ProjectEventList,
                            baseObject: self.Project,
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    } finally {
                        app.loading(false);
                    }
                }

                //打开订单详情模块
                self.openProjectEventDetail = function (value) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "ProjectEvent",
                            BusinessObjectType: ProjectEventViewModel,
                            html: "Views/ProjectEvent/ProjectEvent.html",
                            baseObject: value,
                            callback: function () {
                                self.ProjectEventListGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
                // #endregion


                // #region 任务/问题处理
                //添加任务/问题
                self.newTaskEvent = function () {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            BusinessObjectName: "Question",
                            BusinessObjectType: QuestionViewModel,
                            html: "Views/Question/Question.html",
                            Method: "ProjectNew",//New And Search
                            Models: self.QuestionList,
                            baseObject: self.Project,
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    } finally {
                        app.loading(false);
                    }
                }

                //打开详情模块
                self.openTaskDetail = function (value) {
                    try {
                        app.loading(true);
                        var args = {
                            app: app,
                            Method: "Search",
                            BusinessObjectName: "Question",
                            BusinessObjectType: QuestionViewModel,
                            html: "Views/Question/Question.html",
                            baseObject: value,
                            callback: function () {
                                self.QuestionListGridView.refresh();
                            }
                        };
                        Common.Utilities.show(args);
                    } catch (e) {
                        app.message(e);
                    }
                }
                // #endregion

            }


            //漏斗事件
            {
                /////////////记账公司/////////////////////////////////////////////////////////
                {
                    //记账公司
                    self.selectCompanyEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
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
                                    Conditions: conditions
                                }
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
                    };
                }

                /////////////商务/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectSalesEvent = function (obj, conditions) {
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
                                    obj.SalesId(selectedData.UserId);
                                    obj.SalesName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SalesId(null);
                                        obj.SalesName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeSalesEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SalesId(null);
                                obj.SalesName(null);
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
                                    obj.SalesId(response.data[0].UserId);
                                    obj.SalesName(response.data[0].UserName);
                                } else {
                                    self.selectSalesEvent(obj, conditions);
                                }
                            } else {
                                obj.SalesId(null);
                                obj.SalesName(null);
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

                /////////////项目担当/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectManagerEvent = function (obj, conditions) {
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
                                    obj.ManagerId(selectedData.UserId);
                                    obj.ManagerName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ManagerId(null);
                                        obj.ManagerName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeManagerEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ManagerId(null);
                                obj.ManagerName(null);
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
                                    obj.ManagerId(response.data[0].UserId);
                                    obj.ManagerName(response.data[0].UserName);
                                } else {
                                    self.selectManagerEvent(obj, conditions);
                                }
                            } else {
                                obj.ManagerId(null);
                                obj.ManagerName(null);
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

                /////////////项目成员/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectTeamEvent = function (line, conditions) {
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
                                    line.MemberId(selectedData.UserId);
                                    line.MemberName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.MemberId(null);
                                        line.MemberName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeTeamEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.MemberId(null);
                                line.MemberName(null);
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
                                    line.MemberId(response.data[0].UserId);
                                    line.MemberName(response.data[0].UserName);
                                } else {
                                    self.selectTeamEvent(line, conditions);
                                }
                            } else {
                                line.MemberId(null);
                                line.MemberName(null);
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

                /////////////任务负责人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectOwnerEvent = function (line, conditions) {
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
                                    line.OwnerId(selectedData.UserId);
                                    line.OwnerName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        line.OwnerId(null);
                                        line.OwnerName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeOwnerEvent = function (line, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                line.OwnerId(null);
                                line.OwnerName(null);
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
                                    line.OwnerId(response.data[0].UserId);
                                    line.OwnerName(response.data[0].UserName);
                                } else {
                                    self.selectOwnerEvent(line, conditions);
                                }
                            } else {
                                line.OwnerId(null);
                                line.OwnerName(null);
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

        };
        return ProjectViewModel;
    });
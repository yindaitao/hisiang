require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ProjectModel: "Views/Models/ProjectModel",
        ProjectViewModel: "Views/Project/ProjectViewModel",
    },
});
define(['Enumerator', 'ProjectModel', 'ProjectViewModel'],
    function (Enumerator, ProjectModel, ProjectViewModel) {
        var ProjectListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ProjectListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myProjectModel = new ProjectModel();

            //列表
            self.ProjectListGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ProjectList = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {

                    /*-------------------------------------------------------------*/
                    //gridView 初始化
                    self.ProjectListGridView.initializer({
                        objectName: "ProjectListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100,
                    });

                    //gridView 加载数据
                    self.ProjectListGridView.dataLoading({
                        url: "api/Project/GetProjects",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                        },
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ProjectListGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });
                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                app.ProjectListClose(args);
            };


            //打开订单详情模块
            self.openDetail = function (value) {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        Method: "Search",
                        BusinessObjectName: "Project",
                        BusinessObjectType: ProjectViewModel,
                        html: "Views/Project/Project.html",
                        baseObject: value,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                }
            }

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    
                    app.loading(true);
                    for (var i = 0; i < self.ProjectList().length; i++) {
                        var Project = self.ProjectList()[i];
                        var projectId = Project.ProjectId;
                        if (Project.Choosed() === true) {

                            Common.Utilities.ajax("/api/Project/IsDelete", ko.toJSON(projectId), function (response) {                                
                                if (response.RecordCount === 1) {
                                    app.message("此项目已存在问题清单中，所有不允许直接删除，可以修改订单的状态!");
                                }
                                else {    
                                    //删除
                                    //debugger
                                    for (var i = 0; i < self.ProjectList().length; i++) {
                                         var Project = self.ProjectList()[i];
                                        if (Project.Choosed() === true) {
                                            //删除
                                            Project.UIStatus("Delete");                                           
                                            Common.Utilities.ajax("/api/Project/Save", ko.toJSON(Project), function (response) {
                                                if (response.RecordCount >= 1) {                                                   
                                                    self.searchEvent();
                                                    app.message("删除成功！");
                                                }
                                                else {
                                                    app.message(response.data);
                                                }
                                            }, function (e) {
                                                app.message(e);
                                            });
                                            console.log(Project)
                                        }
                                    }               
                                }
                            })
                        }
                    }
                } catch (e) {
                    app.message(e);
                }
                finally {

                }
            }        
            //添加事件
            self.newEvent = function () {
                try {
                    app.loading(true);
                    var args = {
                        app: app,
                        BusinessObjectName: "Project",
                        BusinessObjectType: ProjectViewModel,
                        html: "Views/Project/Project.html",
                        Method: "New",//New And Search
                        Models: self.ProjectList,
                        baseObject: null,
                    };
                    Common.Utilities.show(args);
                } catch (e) {
                    app.message(e);
                } finally {
                    app.loading(false);
                }
            }
            //搜索
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var fieldName = null;
                    var ths = $("#" + self.modelId + " .MagicBox-GridView-title > table > thead > tr > th");
                    for (var i = 0; i < ths.length; i++) {
                        var th = ths[i];
                        var name = $(th).select(".cell-nowrap").text()
                        if (name === columnName) {
                            var bindvalue = $($($("#" + self.modelId + " .MagicBox-GridView-body > table > tbody > tr > td")[i]).find("[data-bind]")[0]).attr("data-bind");
                            if (Common.Utilities.isEmpty(bindvalue)) break;
                            fieldName = bindvalue.split(',')[0].split(':')[1];
                            break;
                        }
                    }

                    var con = [{ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue }];
                    if (!!!fieldValue) { con = null; }

                    //gridView 加载数据
                    self.ProjectListGridView.dataLoading({
                        url: "/api/Project/GetProjects",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        //data: {
                        //    LoadChildren: "NoLoad",
                        //    Conditions: con,
                        //}
                        data: {
                            IsReverse: true,
                            LoadChildren: "NoLoad",
                            Conditions: con                           
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }


            //导出事件
            self.exportEvent = function () { }

            //高级查询功能
            self.advancedSearchEvent = function (Conditions) {
                try {

                    //gridView 加载数据
                    self.ProjectListGridView.dataLoading({
                        url: "/api/Project/GetProjects",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: Conditions,
                        },
                    });

                } catch (e) {
                    app.message(e);
                }
            }
        }
        return ProjectListViewModel;
    });
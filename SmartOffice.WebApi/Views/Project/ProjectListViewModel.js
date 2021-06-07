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
        var ProjectListViewModel = function (app, options) {
            var self = this;

            //模块信息
            self.myName = "ProjectListInfo";

            //模块Id
            self.modelId = options.modelId;

            //Model
            var myProjectModel = new ProjectModel();

            //列表
            self.ProjectGridView = new MagicBox.GridView();

            //绑定对象到UI
            self.ProjectList = ko.observableArray();

            //通用查询条件
            self.Conditions = [
                //{ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
            ];

            ////有需要保存的数据
            self.isSave = true;

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.ProjectGridView.initializer({
                        objectName: "ProjectGridView",
                        tableId: self.modelId + "-gridview",
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.ProjectGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //gridView 加载数据
                    self.ProjectGridView.dataLoading({
                        url: "api/Project/GetRecords",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: [],
                        },
                    });

                    /*-------------------------------------------------------------*/
                    //TODO

                } catch (e) {
                    app.message(e);
                }
            };

            /*=========================================================*/

            //删除事件
            self.deleteEvent = function () {
                try {
                    if (self.ProjectGridView.isSelected() === true) {
                        app.message("是否删除选中的行？", "YesNo", function (result) {
                            if (result) {
                                var cacheArr = [];
                                $.each(self.ProjectList(), function (index, data) {
                                    if (data.UIStatus() === "Original" || data.UIStatus() === "New") {
                                        //self.ExpendTypeGridView.deleteRow();
                                    } else {
                                        data.UIStatus("Delete");
                                        data.Activated("No");
                                        cacheArr.push(data);
                                    }
                                });
                                app.loading(true);
                                //line.UIStatus("Delete");
                                Common.Utilities.ajax("api/Project/Save", ko.toJSON(cacheArr), function (response) {
                                    self.ProjectGridView.refresh();
                                    toastr.success('删除成功!');
                                    app.loading(false);
                                }, function (error) {
                                    app.message(error);
                                });
                            }
                        });
                    } else {
                        app.message("未选中行");
                    }
                } catch (e) {
                    app.message(e);
                }

            }

            //选择行
            self.isSelected = ko.computed(function () {
                return self.ProjectGridView.isSelected();
            });

            self.isSave = ko.computed(function () {
                var result = false;
                for (var i in self.ProjectList()) {
                    var line = self.ProjectList()[i];
                    if (line.Status() === true || line.UIStatus() !== "Original")
                        result = true;
                }
                return result;
            });

            //保存事件
            self.saveEvent = function (myself, event, callback) {
                try {
                    var list = self.ProjectList();
                    for (var item in list) {
                        if (Common.Utilities.isEmpty(list[item].Code()) || Common.Utilities.isEmpty(list[item].Name())) {
                            app.message("编号与名称不能为空！！");
                            return;
                        }
                    }

                    app.loading(true);
                    var handleDataList = [];
                    for (var i in self.ProjectList()) {
                        var line = self.ProjectList()[i];
                        if (line.UIStatus() === "New" || line.UIStatus() === "Modify") {

                            handleDataList.push(line);
                        }
                    }

                    Common.Utilities.ajax("api/Project/Save", ko.toJSON(handleDataList), function (response) {

                        self.ProjectGridView.refresh();

                        app.loading(false);
                        toastr.success('保存成功!');
                    }, function (error) {
                        app.message(error);
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //添加事件
            self.newEvent = function () {
                try {
                    self.ProjectGridView.addRow({
                        Code: null,
                        Name: null,
                        IsPettyCash: "No",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        Remarks: null,
                        UIStatus: "New",
                        CompanyId: app.user.company(),
                        Activated: "Yes"
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //查找事件
            self.searchEvent = function (columnName, fieldValue) {
                try {
                    var conds = [];
                    if (!Common.Utilities.isEmpty(fieldValue)) {
                        if (Common.Utilities.isEmpty(columnName.Code)) {
                            app.message("请选择查询依据的字段名称");
                            return;
                        }
                        conds.push({ FieldName: columnName.Code, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    }

                    var fieldName = columnName.Code;

                    self.Conditions.push({ FieldName: fieldName, Operation: "CONTAIN", ConditionValue: fieldValue, Relationship: "AND" });
                    //gridView 加载数据
                    self.ProjectGridView.dataLoading({
                        url: "api/Project/GetRecords",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        data: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                    });
                } catch (e) {
                    app.message(e);
                }
            }

            //高级查询
            self.advancedSearchEvent = function (cons) {
                try {
                    cons = Common.Utilities.ConnectConditions(self.Conditions, ko.toJS(cons));
                    //gridView 加载数据
                    self.ProjectGridView.dataLoading({
                        url: "api/Project/GetRecords",
                        model: myProjectModel.Project,
                        models: self.ProjectList,
                        data: {

                            LoadChildren: "NoLoad",
                            Conditions: cons,
                            //Sorts: [
                            //    { FieldName: "DocEntry", type: "Descending" }
                            //]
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
                    var data = ko.toJS(self.ProjectList());

                    Common.Utilities.downloadForJS(data);

                } catch (e) {
                    app.message(e);
                }
            }

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: options.modelId,
                };
                if (self.isSave()) {

                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {

                            app.ProjectListClose(args);
                        }
                    });
                }
                else {
                    app.ProjectListClose(args);
                }
            }

        }
        return ProjectListViewModel;
    });
require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AlertModel: "MagicBox.System/Models/AlertModel",
    },
});
define(['Enumerator', 'AlertModel'],
    function (Enumerator, AlertModel) {
        var AlertViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "AlertInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AlertModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //组织框架
            self.Alert = new myModel.Alert({});

            //列表
            self.AlertLineGridView = new MagicBox.GridView();

            //子表集合
            self.AlertLines = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    if (options.Method !== "New") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                //LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "Code", Operation: "EQUAL", ConditionValue: options.baseObject.Code() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/Alert/GetAlerts", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.Alert, response.data[0], self.Alert);
                            }
                            app.loading(false);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.Alert, "", self.Alert);
                        app.loading(false);
                    }

                    //gridView 初始化
                    self.AlertLineGridView.initializer({
                        objectName: "AlertLineGridView",
                        tableId: self.modelId + "-gridview",
                        isNavigator: false,
                        model: myModel.AlertLine,
                        models: self.Alert.AlertLines,
                    });

                    //gridView 加载数据状态
                    ko.computed(function () {
                        var State = self.AlertLineGridView.loading();
                        if (State === false)
                            app.loading(false);
                        else
                            app.loading(true);
                    });

                    //监控子表集合
                    ko.computed(function () {
                        //debugger;
                        self.AlertLines([]);
                        self.Alert.AlertLines().forEach(function (line) {
                            if (line.UIStatus() !== "Delete")
                                self.AlertLines.push(line);
                        });
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.AlertClose(args);
                        }
                    });
                }
                else {
                    app.AlertClose(args);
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
            }

            //新建
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.Alert, "", self.Alert);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除组织架构
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.Alert.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/Alert/Save", ko.toJSON(self.Alert), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('操作成功!'); app.loading(false);
                                    options.Models.remove(options.baseObject);
                                    myModel.Status(false);
                                    self.closing();
                                }
                                else {
                                    throw response.data;
                                }
                            }, function (e) {
                                throw e;
                            });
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
                    Common.Utilities.ajax("/api/Alert/Save", ko.toJSON(self.Alert), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.Alert, response.data, self.Alert);
                            if (options.Method === "Search") {
                                Common.Utilities.InitNewObject(myModel.Alert, response.data, options.baseObject);
                            }
                            else {
                                options.Models.push(new myModel.Alert(response.data));
                                // self.newEvent();
                            }
                            toastr.success('保存成功!'); app.loading(false);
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
            }

            //事件执行
            self.runningEvent = function (value) {
                self.Alert.isRunning(value);
                self.saveEvent();
            }

            //添加行
            self.newLine = function () {

                try {
                    var lineNum = Common.Utilities.GetNextLineNum(self.Alert.AlertLines());

                    self.AlertLineGridView.addRow({
                        Code: self.Alert.Code(),
                        LineNum: lineNum,
                        VisOrder: lineNum,
                        Activated: "可用",
                        CreatorId: app.user.userId(),
                        Creator: app.user.userName(),
                        CreateDate: (new Date()).format("yyyy-MM-dd HH:mm:ss.fff"),
                        UpdateDate: null,
                        Remarks: null,
                        UIStatus: "New",
                    }, false);
                } catch (e) {
                    app.message(e);
                }

            }

            //删除行
            self.newDelete = function () {
                try {
                    //debugger;
                    var line = self.AlertLineGridView.selectedRow;
                    if (line.UIStatus() === "New") {

                        self.Alert.AlertLines.remove(line);
                    } else {
                        line.UIStatus("Delete");
                    }
                    //self.AlertLineGridView.deleteRow();
                } catch (e) {
                    app.message(e);
                }
            }

            //展示方式发生变化
            self.showTypeChangedEvent = function (value) {
                if (value === "Text") {
                    self.Alert.AlertUserType("BySpecify");
                } else {
                    self.Alert.AlertUserType("ByMatrix");
                }
            }

            //////////////////////////////////////////////////////////////////////
            {
                //获取用户
                self.selectedUserEvent = function (line, conditions) {
                    try {
                        var conds = [{
                            "FieldName": "UserId",
                            "Operation": "GRATER_THAN",
                            "ConditionValue": 1,
                            "Relationship": "AND"
                        },
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        if (conditions) {
                            conds = conditions;
                        }
                        var args = {
                            url: "api/User/GetUsers",
                            isSingle: true,
                            title: "请选择用户",
                            searchField: "名称",
                            primaryKey: "UserId",
                            init: {
                                fields: [
                                    { name: "UserName", description: "用户名称", width: 250 },
                                    { name: "OrganizationName", description: "组织机构", width: 250 },
                                    { name: "UserId", description: "用户编码", width: 80 },
                                ]
                            },
                            model: function (User) {
                                var myself = this;
                                myself.Choosed = ko.observable(false);
                                myself.UserId = ko.observable(User.UserId);
                                myself.UserName = ko.observable(User.UserName);
                                myself.OrganizationName = ko.observable(User.OrganizationName);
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

                //用户发生变化后触发
                self.changeUserEvent = function (line, value) {
                    try {
                        app.loading(true);
                        var conditions = [
                            {
                                "FieldName": "UserId",
                                "Operation": "GRATER_THAN",
                                "ConditionValue": 1,
                                "Relationship": "AND"
                            },
                            { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" }
                        ];
                        //条件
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
                                self.selectedUserEvent(line, conditions);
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
            //////////////////////////////////////////////////////////////////////

        };
        return AlertViewModel;
    });
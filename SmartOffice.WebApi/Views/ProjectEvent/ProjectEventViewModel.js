require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        ProjectEventModel: "View/Models/ProjectEventModel",
    },
});
define(['Enumerator', 'ProjectEventModel'],
    function (Enumerator, ProjectEventModel) {
        var ProjectEventViewModel = function (app, options) {
            var self = this;

            //对象名称
            self.myName = "ProjectEventInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new ProjectEventModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderEdit = ko.observable(false);

            //对象Model
            self.ProjectEvent = new myModel.ProjectEvent({});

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
                                    CreateNewObject(myModel.ProjectEvent, "", self.ProjectEvent);

                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                {
                                                    FieldName: "DocEntry", Operation: "EQUAL"
                                                    //FieldName: "ProjectEventId", Operation: "EQUAL"
                                                    ,
                                                    ConditionValue: options.baseObject.DocEntry(),
                                                    Relationship: "AND"
                                                },
                                            ],
                                        },
                                    };
                                    Common.Utilities.ajax("api/ProjectEvent/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {

                                            Common.Utilities.InitNewObject(myModel.ProjectEvent, response.data[0], self.ProjectEvent);
                                            
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                            case "ProjectEvent"://客户页面创建新订单
                                {
                                    CreateNewObject(myModel.ProjectEvent, "", self.ProjectEvent);

                                    self.ProjectEvent.PrjCode(options.baseObject.PrjCode());
                                    self.ProjectEvent.PrjName(options.baseObject.PrjName());

                                    flagData(true);
                                }
                                break;
                                
                        }

                        //加载数据状态
                        ko.computed(function () {
                            if (flagData() === true) {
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
            self.closing = function (data, ProjectEvent) {
                var args = {
                    modelId: self.modelId,
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.ProjectEventClose(args);
                        }
                    });
                }
                else {
                    app.ProjectEventClose(args);
                }
            };
            /*==============================================================================*/

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.UIStatus("New");
                bindUIModel.Closed("No");
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
                bindUIModel.RecordDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
            }


            //添加
            self.newProjectEvent = function () {
                try {
                    CreateNewObject(myModel.ProjectEvent, "", self.ProjectEvent);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除
            self.deleteProjectEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.ProjectEvent.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/ProjectEvent/Save", ko.toJSON(self.ProjectEvent), function (response) {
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
            //self.saveProjectEvent = function () {
            //    try {
            //        app.loading(true);
            //        //下面加表单验证条件
            //        Common.Utilities.ajax("api/ProjectEvent/Save", ko.toJSON(self.ProjectEvent), function (response) {

            //            if (response.RecordCount >= 1) {
            //                Common.Utilities.InitNewObject(myModel.ProjectEvent, response.data, self.ProjectEvent);
            //                if (options.Method === "Search") {
            //                    Common.Utilities.InitNewObject(myModel.ProjectEvent, response.data, options.baseObject);
            //                }
            //                else {
            //                    options.Models.push(new myModel.ProjectEvent(response.data));
            //                    self.newProjectEvent();
            //                }
            //                toastr.success('保存成功!');
            //                self.closing();
            //                app.loading(false);
            //            }
            //            else {
            //                throw response.data;
            //            }
            //        }, function (e) {
            //            app.message(e);
            //        });
            //    } catch (e) {
            //        app.message(e);
            //    }

            //};

            self.saveProjectEvent = function (myself, ProjectEvent, callback) {
                try {
                    app.loading(true);
                    //if (Common.Utilities.isEmpty(self.ProjectEvent.ProjectName())) {
                    //    app.message("请输入项目名称");
                    //    return false;
                    //}
                    //if (Common.Utilities.isEmpty(self.ProjectEvent.ProjectEventType())) {
                    //    app.message("请输入问题类型");
                    //    return false;
                    //}
                    //if (Common.Utilities.isEmpty(self.ProjectEvent.Caption())) {
                    //    app.message("请输入问题标题");
                    //    return false;
                    //}
                    
                    Common.Utilities.ajax("api/ProjectEvent/Save", ko.toJSON(self.ProjectEvent),
                        //执行成功
                        function (response) {
                            if (response.RecordCount >= 1) {

                                Common.Utilities.InitNewObject(myModel.ProjectEvent, response.data, self.ProjectEvent);
                                if (options.Method === "Search") {
                                    app.loading(false);
                                    self.isSave(false);
                                }
                                else {
                                    //options.Models.splice(0, 0, new myModel.ProjectEvent(response.data));
                                    self.isSave(false);
                                }
                                toastr.success('保存成功!');
                                
                                self.closing();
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

            //催办
            self.hastenProjectEvent = function () {
                try {
                    app.loading(true);
                    Common.Utilities.ajax("/api/ProjectEvent/Hasten", ko.toJSON(self.ProjectEvent), function (response) {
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
            self.solveProjectEvent = function () {
                try {
                    self.ProjectEvent.SolveDatetime((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                    self.ProjectEvent.Closed("Yes");
                    self.saveProjectEvent();
                } catch (e) {
                    app.message(e);
                }
            };
            //确认
            self.confirmProjectEvent = function () {
                try {
                    self.ProjectEvent.DocStatus("Close");
                    self.saveProjectEvent();
                } catch (e) {
                    app.message(e);
                }
            };
            //上传文件
            self.uploadComplatedProjectEvent = function (fileObject) {
                try {
                    console.log(fileObject);
                    self.Borrow.Attachments(fileObject[0].filePath);
                } catch (e) {
                    app.message(e);
                }
            };

            //漏斗
            {
                /////////////提出人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserProjectEvent = function (obj, conditions) {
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
                                    obj.DiscovererId(selectedData.UserId);
                                    obj.DiscovererName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.DiscovererId(null);
                                        obj.DiscovererName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserProjectEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.DiscovererId(null);
                                obj.DiscovererName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.DiscovererId(response.data[0].UserId);
                                    obj.DiscovererName(response.data[0].UserName);
                                } else {
                                    self.selectUserProjectEvent(obj, conditions);
                                }
                            } else {
                                obj.DiscovererId(null);
                                obj.DiscovererName(null);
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
                /////////////解决人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserProjectEvent1 = function (obj, conditions) {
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
                                    obj.SolverId(selectedData.UserId);
                                    obj.SolverName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.SolverId(null);
                                        obj.SolverName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserProjectEvent1 = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.SolverId(null);
                                obj.SolverName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.SolverId(response.data[0].UserId);
                                    obj.SolverName(response.data[0].UserName);
                                } else {
                                    self.selectUserProjectEvent(obj, conditions);
                                }
                            } else {
                                obj.SolverId(null);
                                obj.SolverName(null);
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
                /////////////确定人/////////////////////////////////////////////////////////
                {
                    //用户编码
                    self.selectUserProjectEvent2 = function (obj, conditions) {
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
                                    obj.ConfirmorId(selectedData.UserId);
                                    obj.ConfirmorName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.ConfirmorId(null);
                                        obj.ConfirmorName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeUserProjectEvent2 = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.ConfirmorId(null);
                                obj.ConfirmorName(null);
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
                            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.ConfirmorId(response.data[0].UserId);
                                    obj.ConfirmorName(response.data[0].UserName);
                                } else {
                                    self.selectUserProjectEvent(obj, conditions);
                                }
                            } else {
                                obj.ConfirmorId(null);
                                obj.ConfirmorName(null);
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
        return ProjectEventViewModel;
    });
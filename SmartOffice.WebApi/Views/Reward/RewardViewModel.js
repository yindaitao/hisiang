require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        RewardModel: "Views/Models/RewardModel"
    }
});
define(['Enumerator', 'RewardModel'],
    function (Enumerator, RewardModel) {
        var RewardViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "RewardInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new RewardModel();
            //收款核销
            self.Reward = new myModel.Reward({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //列表
            self.RewardLineGridView = new MagicBox.GridView();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    app.loading(false);
                    //初始化数据
                    {

                        var flagData = ko.observable(false);
                        switch (options.Method) {
                            case "New"://创建新订单
                                {
                                    CreateNewObject(myModel.Reward, "", self.Reward);
                                    flagData(true);
                                }
                                break;
                            case "Search"://根据单据号加载
                                {
                                    var criteria = {
                                        type: "Search",
                                        Parameter: {
                                            Conditions: [
                                                { FieldName: "DocEntry", Operation: "EQUAL", ConditionValue: options.baseObject.DocEntry(), Relationship: "AND" }
                                            ]
                                        }
                                    };
                                    Common.Utilities.ajax("api/Reward/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Reward, response.data[0], self.Reward);
                                            //debugger
                                        }
                                        flagData(true);
                                    }, function (error) {
                                        throw error;
                                    });
                                }
                                break;
                        }
                    }
                }
                catch (e) {
                    app.message(e);
                }
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.RewardClose(args);
                        }
                    });
                }
                else {
                    app.RewardClose(args);
                }
            };



            //上传文件
            self.uploadComplatedEvent = function (line, fileObject) {
                try {
                    var files = "";
                    line.FilePath(files + fileObject[0].filePath);
                    line.Attachment(files + fileObject[0].rawFileName);
                } catch (e) {
                    app.message(e);
                }
            };

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Reward"));
                bindUIModel.CreatorId(app.user.userId());
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                //bindUIModel.OrganizationCode(app.user.organization());
                //bindUIModel.OrganizationName(app.user.organizationname());
                bindUIModel.CompanyId(app.user.company());
                bindUIModel.CompanyName(app.user.companyname());
            };

            //事件处理
            {
                //作废事件
                self.cancelEvent = function () {
                    try {
                        app.message("确认要作废此数据？", "YesNo", function (result) {
                            if (result) {
                                app.loading(true);
                                self.Reward.Canceled("Yes");
                                self.Reward.UIStatus("Modify");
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
                        //if (self.Reward.Days()<=0) {
                        //    app.message("天数不能小于0");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Reward.BeginDate())) {
                        //    app.message("请选择开始日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Reward.EndDate())) {
                        //    app.message("请输选择结束日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Reward.Cause())) {
                        //    app.message("请输入请假事由");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Reward.CompanyName())) {
                        //    app.message("请输选择所属公司");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Reward.OrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}
                        Common.Utilities.ajax("api/Reward/Save", ko.toJSON(self.Reward),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Reward, response.data, self.Reward);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Reward(response.data));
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

                //提交审批
                self.submitApproveEvent = function () {
                    try {
                        app.loading(true);
                        self.OrderDisable(false);
                        self.Reward.Approve("Yes");
                        self.Reward.ApproveStatus("Pending");
                        self.Reward.ApproveComments(parseInt(self.Reward.ApproveComments()) + 1);
                        self.Reward.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Reward, "", self.Reward);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //gridview添加行删除行处理
                {
                    //上传文件
                    self.uploadComplatedEvent = function (line, fileObject) {
                        try {
                            var files = "";
                            line.FilePath(files + fileObject[0].filePath);
                            line.Attachment(files + fileObject[0].rawFileName);
                        } catch (e) {
                            app.message(e);
                        }
                    };
                }


                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Reward.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Reward.DocEntry()
                                }
                            ]
                        };
                        Common.BusinessLogic.print(options);
                        app.loading(false);
                    } catch (e) {
                        app.message(e);
                    }
                };
            }
            //漏斗
            {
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
                                    obj.RewardId(selectedData.UserId);
                                    obj.RewardName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.RewardId(null);
                                        obj.RewardName(null);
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
                                obj.RewardId(null);
                                obj.RewardName(null);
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
                                    obj.RewardId(response.data[0].UserId);
                                    obj.RewardName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.RewardId(null);
                                obj.RewardName(null);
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

            //列表漏斗
            {

                {
                    //选择部门
                    self.selectLineCompanyEvent = function (obj) {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var cons = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "OrganizationType", Operation: "EQUAL", ConditionValue: "B", Relationship: "AND" }
                            ];

                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: cons,
                                },
                            };

                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", criteria);
                            var organizationUser = ko.mapping.fromJS(result);

                            var args = {
                                init: {
                                    title: "所属公司",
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

                    //清理选择部门
                    self.changeLineCompanyEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvCompanyId(null);
                            obj.InvCompanyName(null);
                            return;
                        }
                    }
                }

                /////////////分摊明细选择所属部门/////////////////////////////////////////////////////////
                {
                    //选择部门
                    self.selectLineDepartmentEvent = function (obj) {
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
                                        { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: obj.InvCompanyId() },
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
                                        obj.InvOrganizationCode(line.code());
                                        obj.InvOrganizationName(line.name());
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
                    self.changeLineDepartmentEvent = function (obj, value) {
                        if (Common.Utilities.isEmpty(value)) {
                            obj.InvOrganizationCode(null);
                            obj.InvOrganizationName(null);
                            return;
                        }
                    }
                }

                /////////////分摊选择人员/////////////////////////////////////////////////////////
                //{
                //    //获取执行人
                //    self.selectUserEvent = function (line, conditions) {
                //        try {
                //            var conds = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: line.InvCompanyId(), Relationship: "AND"},
                //                { FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: line.InvOrganizationCode() },
                //            ];
                //            if (conditions) {
                //                conds = conditions;
                //            }
                //            var args = {
                //                url: "api/User/GetUsers",
                //                isSingle: true,
                //                title: "选择人员",
                //                searchField: "名称",
                //                primaryKey: "UserName",
                //                init: {
                //                    fields: [
                //                        { name: "UserName", description: "人员名称", width: 100 },
                //                        { name: "OrganizationName", description: "部门名称", width: 100 },
                //                        { name: "OrganizationCode", description: "部门编码", width: 100 },
                //                        { name: "UserId", description: "人员编码", width: 80 },
                //                        //{ name: "CompanyId", description: "公司编码", width: 100 },
                //                        //{ name: "CompanyName", description: "公司名称", width: 100 }
                //                    ]
                //                },
                //                model: function (entity) {
                //                    var myself = this;
                //                    myself.Choosed = ko.observable(false);
                //                    myself.UserId = ko.observable(entity.UserId);
                //                    myself.UserName = ko.observable(entity.UserName);
                //                    myself.OrganizationCode = ko.observable(entity.OrganizationCode);
                //                    myself.OrganizationName = ko.observable(entity.OrganizationName);
                //                    //myself.CompanyId = ko.observable(entity.CompanyId);
                //                    //myself.CompanyName = ko.observable(entity.CompanyName);
                //                },
                //                searchCriteria: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conds
                //                },
                //                selectedCallBack: function (selectedData) {
                //                    line.UserId(selectedData.UserId);
                //                    line.UserName(selectedData.UserName);
                //                    line.InvOrganizationCode(selectedData.OrganizationCode);
                //                    line.InvOrganizationName(selectedData.OrganizationName);
                //                },
                //                noSelectedValueCallBack: function () {
                //                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                //                        line.UserId(null);
                //                        line.UserName(null);
                //                        line.InvOrganizationCode(null);
                //                        line.InvOrganizationName(null);
                //                    }
                //                }
                //            };
                //            Common.ChooseFormList.show(app, args);
                //        } catch (e) {
                //            app.message(e);
                //        }
                //    };

                //    //值改变时触发
                //    self.changeUserEvent = function (line, value) {
                //        try {
                //            if (Common.Utilities.isEmpty(value)) {
                //                line.UserId(null);
                //                line.UserName(null);
                //                line.InvOrganizationCode(null);
                //                line.InvOrganizationName(null);
                //                return;
                //            }
                //            app.loading(true);
                //            var conditions = [
                //                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                //                { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: value },
                //            ];
                //            //获取执行人
                //            var criteria = {
                //                type: "Search",
                //                Parameter: {
                //                    LoadChildren: "NoLoad",
                //                    Conditions: conditions,
                //                },
                //            };
                //            var response = Common.Utilities.ajaxAsync("api/User/GetUsers", criteria);
                //            if (response.RecordCount >= 1) {
                //                if (response.RecordCount === 1) {
                //                    line.UserId(response.data[0].UserId);
                //                    line.UserName(response.data[0].UserName);
                //                    line.InvOrganizationCode(response.data[0].OrganizationCode);
                //                    line.InvOrganizationName(response.data[0].OrganizationName);
                //                } else {
                //                    self.selectUserEvent(line, conditions);
                //                }
                //            } else {
                //                line.UserId(null);
                //                line.UserName(null);
                //                line.InvOrganizationCode(null);
                //                line.InvOrganizationName(null);
                //                app.message("您输入的值不存在，请重新输入");
                //            }
                //        }
                //        catch (e) {
                //            app.message(e);
                //        } finally {
                //            app.loading(false);
                //        }
                //    }
                //}
            }





            //审批过程
            self.approveProcessEvent = function () {
                try {
                    var criteria = {
                        approveNoteEntry: self.Reward.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };

            //审批意见
            self.approveComments = function () {
                try {
                    var criteria = {
                        DocEntry: self.Reward.DocEntry()
                    };
                    Common.BusinessLogic.ApproveComments("api/Reward/GetRecords", criteria);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return RewardViewModel;
    });
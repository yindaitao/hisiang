require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        AuthorityModel: "Views/Models/AuthorityModel"
    }
});
define(['Enumerator', 'AuthorityModel'],
    function (Enumerator, AuthorityModel) {
        var AuthorityViewModel = function (app, options) {
            var self = this;
            //对象名称
            self.myName = "AuthorityInfo";
            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new AuthorityModel();
            //收款核销
            self.Authority = new myModel.Authority({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            //单据是否可编辑
            self.OrderDisable = ko.observable(false);

            //列表
            self.AuthorityLineGridView = new MagicBox.GridView();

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
                                    CreateNewObject(myModel.Authority, "", self.Authority);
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
                                    Common.Utilities.ajax("api/Authority/GetRecords", JSON.stringify(criteria), function (response) {
                                        if (response.RecordCount >= 1) {
                                            Common.Utilities.InitNewObject(myModel.Authority, response.data[0], self.Authority);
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
                    //gridView 初始化
                    {

                        //gridView 初始化
                        self.AuthorityLineGridView.initializer({
                            objectName: "AuthorityLineGridView",
                            tableId: self.modelId + "-gridview",
                            isNavigator: false,
                            model: myModel.AuthorityLine,
                            models: self.Authority.AuthorityLines,
                        });
                        //gridView 加载数据状态
                        ko.computed(function () {

                            if (flagData() === true) {
                                if (self.Authority.Canceled() === "No" && self.Authority.Closed() === "No"
                                    && ((self.Authority.Approve() === "Yes"
                                        && self.Authority.ApproveStatus() === "Rejected")
                                        || self.Authority.Approve() === "No"
                                        || self.Authority.UIStatus() === "New")//进入审核并且示被拒绝
                                ) {
                                    self.OrderDisable(false);
                                } else {
                                    self.OrderDisable(true);

                                }
                                app.loading(false);
                            }
                            else {
                                app.loading(true);
                            }
                        });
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
                            app.AuthorityClose(args);
                        }
                    });
                }
                else {
                    app.AuthorityClose(args);
                }
            };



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

            //新对象初始化赋值
            var CreateNewObject = function (jsModel, data, bindUIModel) {
                Common.Utilities.InitNewObject(jsModel, data, bindUIModel);
                bindUIModel.UIStatus("New");
                bindUIModel.DocEntry(Common.Utilities.GetMaxDocEntry("Authority"));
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
                                self.Authority.Canceled("Yes");
                                self.Authority.UIStatus("Modify");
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
                        //if (self.Authority.Days()<=0) {
                        //    app.message("天数不能小于0");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Authority.BeginDate())) {
                        //    app.message("请选择开始日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Authority.EndDate())) {
                        //    app.message("请输选择结束日期");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Authority.Cause())) {
                        //    app.message("请输入请假事由");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Authority.CompanyName())) {
                        //    app.message("请输选择所属公司");
                        //    return false;
                        //}
                        //if (Common.Utilities.isEmpty(self.Authority.OrganizationName())) {
                        //    app.message("请输选择所属部门");
                        //    return false;
                        //}
                        //子对象删除行处理
                        DeleteDataList.forEach(function (line) {
                            self.Authority.AuthorityLines().push(line);
                        });
                        Common.Utilities.ajax("api/Authority/Save", ko.toJSON(self.Authority),
                            //执行成功
                            function (response) {
                                if (response.RecordCount >= 1) {

                                    Common.Utilities.InitNewObject(myModel.Authority, response.data, self.Authority);
                                    if (options.Method === "Search") {
                                        app.loading(false);
                                        self.isSave(false);
                                    }
                                    else {
                                        options.Models.splice(0, 0, new myModel.Authority(response.data));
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
                        self.Authority.Approve("Yes");
                        self.Authority.ApproveStatus("Pending");
                        self.Authority.ApproveComments(parseInt(self.Authority.ApproveComments()) + 1);
                        self.Authority.UIStatus("Modify");
                        self.saveEvent('approvalyes', null, null);
                    } catch (e) {
                        app.message(e);
                    }
                };

                //添加事件
                self.newEvent = function () {
                    try {
                        CreateNewObject(myModel.Authority, "", self.Authority);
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
                        try {
                            self.AuthorityLineGridView.addRow({
                                DocEntry: self.Authority.DocEntry(),
                                LineNum: Common.Utilities.GetNextLineNum(self.Authority.AuthorityLines().concat(DeleteDataList)),
                                VisOrder: Common.Utilities.GetNextLineNum(self.Authority.AuthorityLines().concat(DeleteDataList)),
                                UIStatus: "New"
                            });
                        } catch (e) {
                            app.message(e);
                        }
                    };


                    //删除行-销售订单行
                    self.deleteLineEvent = function () {
                        try {
                            var line = self.AuthorityLineGridView.selectedRow;
                            if (Common.Utilities.isEmpty(line)) {
                                app.message("未选中任何行");
                                return;
                            }
                            //新添加的行可以直接删除，不需要传到后台
                            if (line.UIStatus() !== "New") {
                                line.UIStatus("Delete");
                                DeleteDataList.push(line);
                                self.Authority.UIStatus("Modify");
                            }
                            self.isSave(true);
                            self.AuthorityLineGridView.deleteRow();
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


                //打印事件
                self.printEvent = function () {
                    try {
                        app.loading(true);
                        var options = {
                            userId: app.user.userId(),
                            companyId: app.user.company(),
                            objectType: self.Authority.ObjectType(),
                            reportPars: [
                                {
                                    'PlainData': '{DocEntry}',
                                    'ParameterValue': self.Authority.DocEntry()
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
                                    obj.AuthorityId(selectedData.UserId);
                                    obj.AuthorityName(selectedData.UserName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.AuthorityId(null);
                                        obj.AuthorityName(null);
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
                                obj.AuthorityId(null);
                                obj.AuthorityName(null);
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
                                    obj.AuthorityId(response.data[0].UserId);
                                    obj.AuthorityName(response.data[0].UserName);
                                } else {
                                    self.selectUserEvent(obj, conditions);
                                }
                            } else {
                                obj.AuthorityId(null);
                                obj.AuthorityName(null);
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
                        approveNoteEntry: self.Authority.ApproveNoteEntry()
                    };
                    Common.BusinessLogic.approveFlow(criteria);
                } catch (e) {
                    app.message(e);
                }
            };
        };
        return AuthorityViewModel;
    });
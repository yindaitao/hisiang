require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        userModel: "MagicBox.System/Models/UserModel",
    },
});
define(['Enumerator', 'userModel', '/Common/md5encrypt.js'],
    function (Enumerator, userModel) {
        return function UserViewModel(app, options) {
            var self = this;

            //模块信息
            self.myName = "Userinfo";

            //模块Id
            self.modelId = options.modelId;

            //业务 Model
            var myModel = new userModel();

            //有需要保存的数据
            self.isSave = myModel.Status;

            //编辑者
            self.User = new myModel.User({});
            self.User.PasswordMask = ko.observable();
            self.User.PasswordMask.subscribe(function (newValue) {
                if (self.User.UIStatus() !== undefined) {
                    if (self.User.UIStatus() === "Original") {
                        self.User.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.User.PasswordMask);

            self.User.ConfirmPwd = ko.observable();
            self.User.ConfirmPwd.subscribe(function (newValue) {
                if (self.User.UIStatus() !== undefined) {
                    if (self.User.UIStatus() === "Original") {
                        self.User.UIStatus("Modify");
                        myModel.Status(true);
                    }
                }
            }, self.User.ConfirmPwd);

            self.UserTypeList = ko.observableArray([{ Code: "", Name: "请选择" }]);

            //初始化
            self.initialize = function () {
                try {

                    switch (app.user.userType()) {
                        case "Manager":
                            self.UserTypeList.push({ Code: "OPManager", Name: "运营商管理员", });
                            self.UserTypeList.push({ Code: "OPUser", Name: "运营商账号", });
                            self.UserTypeList.push({ Code: "UserManager", Name: "用户管理员", });
                            self.UserTypeList.push({ Code: "User", Name: "用户账号", });
                            break;
                        case "OPManager":
                            self.UserTypeList.push({ Code: "OPUser", Name: "运营商账号", });
                            break;
                        case "OPUser":
                            self.UserTypeList.push({ Code: "UserManager", Name: "用户管理员", });
                            break;
                        case "UserManager":
                            self.UserTypeList.push({ Code: "User", Name: "用户账号", });
                            break;
                    }

                    /////////////////////////////////////////
                    if (options.Method !== "New") {
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "UserId", Operation: "EQUAL", ConditionValue: options.baseObject.UserId() },
                                ],
                            },
                        };
                        Common.Utilities.ajax("/api/User/GetUsers", JSON.stringify(criteria), function (response) {
                            if (response.RecordCount >= 1) {
                                Common.Utilities.InitNewObject(myModel.User, response.data[0], self.User);
                            }
                            app.loading(false);
                        }, function (error) { throw error; });
                    } else {
                        CreateNewObject(myModel.User, "", self.User);
                        app.loading(false);
                    }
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
                                app.UserClose(args);
                            }
                        });
                    }
                    else {
                        app.UserClose(args);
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
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
                bindUIModel.IsCFO("No");
                if (app.user.userType() !== "Manager" && app.user.userType() !== "OPManager" && app.user.userType() !== "OPUser") {
                    bindUIModel.CompanyId(app.user.company());
                    bindUIModel.CompanyName(app.user.companyname());
                }
                if (app.user.userType() === "UserManager") {
                    bindUIModel.UserType("User");
                }
            }

            //添加
            self.newEvent = function () {
                try {
                    CreateNewObject(myModel.User, "", self.User);
                } catch (e) {
                    app.message(e);
                }
            }

            //删除
            self.deleteEvent = function () {
                try {
                    app.message("确认要删除此数据？", "YesNo", function (result) {
                        if (result) {
                            self.User.UIStatus("Delete");
                            app.loading(true);
                            Common.Utilities.ajax("/api/User/Save", ko.toJSON(self.User), function (response) {
                                if (response.RecordCount >= 1) {
                                    toastr.success('删除成功!'); app.loading(false);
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
                    if (self.User.PasswordMask() && self.User.ConfirmPwd()) {
                        if (self.User.PasswordMask() === self.User.ConfirmPwd()) {
                            self.User.Password(hex_md5(self.User.PasswordMask()));
                        }
                        else {
                            app.message("两次输入的密码不一致，请重新设置密码");
                            return;
                        }
                    }

                    app.loading(true);
                    Common.Utilities.ajax("/api/User/Save", ko.toJSON(self.User), function (response) {
                        if (response.RecordCount >= 1) {
                            Common.Utilities.InitNewObject(myModel.User, response.data, self.User);
                            if (options.Method === "Search") {
                                Common.Utilities.InitNewObject(myModel.User, response.data, options.baseObject);
                            }
                            else {
                                options.Models.push(new myModel.User(response.data));
                                //self.newEvent();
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
            };

            //漏斗事件
            {
                //选择组织机构
                {
                    //选择组织机构
                    self.selectOrganizationEvent = function () {
                        try {
                            app.loading(true);
                            var treeId = "#" + self.modelId + "-Organizationtree";
                            MagicBox.Tree.initializer(treeId);
                            var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                            //使用正则全部匹配
                            var reg = new RegExp("HtmlStringTemplate", "g");
                            var newString = self.modelId;
                            htmlContent = htmlContent.replace(reg, newString);
                            var parentId = null;
                            if (app.user.userType() === "Manager" || app.user.userType() === "OPManager" || app.user.userType() === "OPUser") {
                                parentId = self.User.CompanyId();
                            } else {
                                parentId = app.user.company();
                            }
                            var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTreeByParentId", parentId);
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
                                        console.log(line);
                                        self.User.OrganizationCode(line.code());
                                        self.User.OrganizationName(line.name());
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

                    //部门变化时
                    self.changeOrganizationEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.OrganizationCode(null);
                                obj.OrganizationName(null);
                                return;
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                //选择公司
                {
                    //选择组织机构
                    self.selectCompanyEvent = function () {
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
                                        console.log(line);
                                        self.User.CompanyId(line.code());
                                        self.User.CompanyName(line.name());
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

                    //公司变化时
                    self.changeCompanyEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CompanyCode(null);
                                obj.CompanyName(null);
                                return;
                            }
                        } catch (e) {
                            app.message(e);
                        }
                    }
                }

                /////////////注册公司/////////////////////////////////////////////////////////
                {
                    //注册公司
                    self.selectCompanyForPayEvent = function (obj, conditions) {
                        try {
                            var conds = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                            ];
                            if (conditions) {
                                conds = conditions;
                            }
                            var args = {
                                url: "api/Company/GetCompanyList",
                                isSingle: true,
                                title: "注册公司",
                                searchField: "名称",
                                primaryKey: "CompanyName",
                                init: {
                                    fields: [
                                        { name: "ShortName", description: "公司简称", width: 120 },
                                        { name: "CompanyName", description: "公司名称", width: 250 }
                                    ]
                                },
                                model: function (entity) {
                                    var myself = this;
                                    myself.Choosed = ko.observable(false);
                                    myself.CompanyId = ko.observable(entity.CompanyId);
                                    myself.CompanyName = ko.observable(entity.CompanyName);
                                    myself.ShortName = ko.observable(entity.ShortName);
                                },
                                searchCriteria: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conds
                                },
                                selectedCallBack: function (selectedData) {
                                    obj.CompanyId(selectedData.CompanyId);
                                    obj.CompanyName(selectedData.CompanyName);
                                    obj.OrganizationCode(selectedData.CompanyId);
                                    obj.OrganizationName(selectedData.CompanyName);
                                },
                                noSelectedValueCallBack: function () {
                                    if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                        obj.CompanyId(null);
                                        obj.CompanyName(null);
                                        obj.OrganizationCode(null);
                                        obj.OrganizationName(null);
                                    }
                                }
                            };
                            Common.ChooseFormList.show(app, args);
                        } catch (e) {
                            app.message(e);
                        }
                    };

                    //值改变时触发
                    self.changeCompanyForPayEvent = function (obj, value) {
                        try {
                            if (Common.Utilities.isEmpty(value)) {
                                obj.CompanyId(null);
                                obj.CompanyName(null);
                                obj.OrganizationCode(null);
                                obj.OrganizationName(null);
                                return;
                            }
                            app.loading(true);
                            var conditions = [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyName", Operation: "CONTAIN", ConditionValue: value },
                            ];
                            //获取执行人
                            var criteria = {
                                type: "Search",
                                Parameter: {
                                    LoadChildren: "NoLoad",
                                    Conditions: conditions,
                                },
                            };
                            var response = Common.Utilities.ajaxAsync("api/BusinessPartner/GetRecords", criteria);
                            if (response.RecordCount >= 1) {
                                if (response.RecordCount === 1) {
                                    obj.CompanyId(response.data[0].CompanyId);
                                    obj.CompanyName(response.data[0].CompanyName);
                                    obj.OrganizationCode(response.data[0].CompanyId);
                                    obj.OrganizationName(response.data[0].CompanyName);
                                } else {
                                    self.selectCompanyForPayEvent(obj, conditions);
                                }
                            } else {
                                obj.CompanyId(null);
                                obj.CompanyName(null);
                                obj.OrganizationCode(null);
                                obj.OrganizationName(null);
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
            /*=====================================================================*/
        }
    });
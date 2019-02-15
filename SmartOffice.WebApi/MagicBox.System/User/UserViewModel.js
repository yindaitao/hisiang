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

            //部门信息
            self.branchList = ko.observableArray();

            //部门信息
            self.departmentList = ko.observableArray();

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

            //初始化
            self.initialize = function () {
                try {
                    {
                        //查询组织
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" }
                                ],
                            },
                        };
                        var response = Common.Utilities.ajaxAsync("api/Organization/GetOrganizations", criteria);
                        for (var i in response.data) {
                            var obj = {
                                Code: response.data[i].Code,
                                Name: response.data[i].Name,
                            }
                            self.branchList.push(obj)
                        }
                    }
                    {
                        //根据组织机构获取部门信息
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
                bindUIModel.Creator(app.user.userName());
                bindUIModel.CreateDate((new Date()).format("yyyy-MM-dd HH:mm:ss.fff"));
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
                                    app.message("操作功能！");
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

            //选择组织机构
            self.UserOrganizationEvent = function () {
                try {
                    app.loading(true);
                    var treeId = "#" + self.modelId + "-Organizationtree";
                    MagicBox.Tree.initializer(treeId);
                    var htmlContent = Common.Utilities.getHtmlString("MagicBox.System/User/Organization.html");
                    //使用正则全部匹配
                    var reg = new RegExp("HtmlStringTemplate", "g");
                    var newString = self.modelId;
                    htmlContent = htmlContent.replace(reg, newString);

                    var result = Common.Utilities.ajaxAsync("api/Organization/GetOrganizationTree", null);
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

            //选择公司
            self.UserBranchEvent = function () {
                try {
                    var conds = [
                        { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y" },
                    ];
                    
                    var args = {
                        url: "api/Branch/GetBranchs",
                        isSingle: true,
                        title: "请选择部门",
                        searchField: "公司编码",
                        primaryKey: "BranchId",
                        init: {
                            fields: [
                                { name: "BranchId", description: "编码", width: 80 },
                                { name: "BranchName", description: "名称", width: 250 },
                            ]
                        },
                        model: function (branch) {
                            var myself = this;
                            myself.Choosed = ko.observable(false);
                            myself.BranchId = ko.observable(branch.BranchId);
                            myself.BranchName = ko.observable(branch.BranchName);
                        },
                        searchCriteria: {
                            LoadChildren: "NoLoad",
                            Conditions: conds
                        },
                        selectedCallBack: function (selectedData) {
                            self.User.BranchCode(selectedData.BranchId);
                            self.User.BranchName(selectedData.BranchName);
                        },
                        noSelectedValueCallBack: function () {
                            if (conditions) {//当触发的事件不是值变化触发时，就不需要清楚数据
                                self.User.BranchCode(null);
                                self.User.BranchName(null);
                            }
                        }
                    }
                    Common.ChooseFormList.show(app, args);
                } catch (e) {
                    app.message(e);
                }
            }
            /*=====================================================================*/
        }
    });
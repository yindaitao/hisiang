require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        UserModel: "MagicBox.System/Models/UserModel",
    },
});
define(['Enumerator', 'UserModel',
    '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator, UserModel) {
        return function AuthorizationViewModel(app, options) {
            var self = this;

            self.myName = "AuthorizationInfo";

            self.modelId = options.modelId;

            //UI菜单 model
            self.treeMenu = ko.observableArray();

            //Model
            var myUserModel = new UserModel();

            //用户列表
            self.UserList = ko.observableArray();

            //列表
            self.UserListGridView = new MagicBox.GridView();

            //选中用户列表
            self.selectedUserList = ko.observableArray();

            //menu可操作
            self.menuEdit = ko.observable(false);

            //检索用户名称
            self.searchUserName = ko.observable();

            var flagMenu = ko.observable(false);

            //ViewModel初始化
            self.initialize = function () {
                try {
                    //gridView 初始化
                    self.UserListGridView.initializer({
                        objectName: "UserListGridView",
                        tableId: self.modelId + "-gridview",
                        displayCount: 100,
                        model: myUserModel.User,
                        models: self.UserList,
                    });

                    /*------------------------------------*/
                    MagicBox.Tree.initializer("#" + self.modelId + "-MenuBusinesstree");
                    //加载菜单
                    Common.Utilities.ajax("api/Authorization/GetTreeUserAuthorization", null, function (result) {
                        ko.mapping.fromJS(result, {}, self.treeMenu);
                        flagMenu(true);
                    }, function (error) {
                        app.message(error);
                    });
                    /*------------------------------------*/
                    ko.computed(function () {
                        if (flagMenu()) {
                            app.loading(false);
                        } else {
                            app.loading(true);
                        }
                    });

                    ko.computed(function () {
                        if (self.selectedUserList().length > 0) {
                            self.menuEdit(true);
                        }
                    });
                }
                catch (e) {
                    app.message(e);
                }
            };

            //对象关闭
            self.closing = function () {
                try {
                    var args = {
                        modelId: self.modelId,
                    };
                    if (self.isSave()) {
                        app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                            if (result) {
                                app.AuthorizationClose(args);
                            }
                        });
                    }
                    else {
                        app.AuthorizationClose(args);
                    }
                } catch (e) {
                    app.message(e);
                }
            };
            /*************************************************************/

            self.isSave = ko.observable(false);

            //保存
            self.save = function () {
                try {
                    app.loading(true);
                    if (self.selectedUserList().length <= 0) {
                        app.message("请选择需要设置的用户！");
                        return;
                    }
                    var obj = {
                        userList: ko.toJS(self.selectedUserList()),
                        userAuth: ko.toJS(self.treeMenu())
                    };
                    Common.Utilities.ajax("api/Authorization/Save", JSON.stringify(obj), function (res) {

                        self.menuEdit(false);
                        self.isSave(false);
                        app.loading(false);
                    }, function (err) {
                        app.message(err);
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //事件
            {

                var eachOrganization = function (obj, array) {
                    if (array === undefined) {
                        array = [];
                        array.push({ FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" });
                    }
                    ko.utils.arrayForEach(obj, function (item, index) {

                        array.push({ FieldName: "OrganizationCode", Operation: "EQUAL", ConditionValue: item.code, Relationship: "OR" });

                        if (item.children.length > 0) {
                            eachOrganization(item.children, array);
                        }

                    });
                    return array;
                }

                //选择组织机构
                self.selectOrganizationEvent = function () {
                    try {
                        self.menuEdit(false);
                        self.UserList([]);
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
                                ],
                            },
                        };

                        Common.Utilities.ajax("api/Organization/GetOrganizationTree", JSON.stringify(criteria), function (result) {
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

                                        app.loading(true);

                                        //获取当前部门下的部门
                                        {
                                            Common.Utilities.ajax("api/Organization/GetOrganizationTreeByParentId", JSON.stringify(line.code()),
                                                function (res) {
                                                    if (res.length > 0) {

                                                        var conds = eachOrganization(res);
                                                        if (conds.length > 0) {
                                                            conds[1]["BracketOpenNum"] = 1;
                                                            conds[conds.length - 1]["BracketCloseNum"] = 1;
                                                        }

                                                        //获取组织下的人员
                                                        {
                                                            var criteria = {
                                                                type: "Search",
                                                                Parameter: {
                                                                    LoadChildren: "NoLoad",
                                                                    Conditions: conds
                                                                }
                                                            };

                                                            Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(criteria),
                                                                function (res) {
                                                                    if (res.RecordCount > 0) {

                                                                        //自动添加行
                                                                        ko.utils.arrayForEach(res.data, function (item, index) {
                                                                            self.UserListGridView.addRow({
                                                                                OrganizationCode: item.OrganizationCode,
                                                                                OrganizationName: item.OrganizationName,
                                                                                UserId: item.UserId,
                                                                                UserName: item.UserName
                                                                            });
                                                                        });

                                                                        app.loading(false);
                                                                    }

                                                                },
                                                                function (err) {
                                                                    app.message(err);
                                                                });
                                                        }


                                                    }
                                                },
                                                function (err) {
                                                    app.message(err);
                                                });
                                        }

                                        thisSelf.closing();
                                    },
                                    cancel: function () {
                                        var thisSelf = this;
                                        thisSelf.closing();
                                    }
                                }
                            };
                            Common.message.ShowCustomer(app, args);

                        }, function (error) {
                            app.message(error);
                        });

                    } catch (e) {
                        app.message(e);
                    }
                }

                //用户选中事件
                self.userSelectedEvent = function (arg1, arg2, arg3, arg4, arg5, arg6) {
                    try {
                        console.log(arg1);
                        self.selectedUserList([]);
                        ko.utils.arrayForEach(self.UserList(), function (user) {
                            if (user.Choosed() === "Yes") {
                                self.selectedUserList.push(user);
                            }
                        });
                        getUserAuth(arg1);

                    } catch (e) {
                        app.message(e);
                    }
                }

                var getUserAuth = function (user) {
                    try {
                        self.menuEdit(true);
                        flagMenu(false);
                        Common.Utilities.ajax("api/Authorization/GetTreeUserAuthorization", JSON.stringify(user.UserId()), function (result) {
                            ko.mapping.fromJS(result, {}, self.treeMenu);
                            flagMenu(true);
                        }, function (error) {
                            app.message(error);
                        });
                    } catch (e) {
                        app.message(e);
                    }
                }

                //检索用户事件
                self.searchUserEvent = function () {
                    try {
                        self.menuEdit(false);
                        app.loading(true);
                        self.UserList([]);
                        var criteria = {
                            type: "Search",
                            Parameter: {
                                LoadChildren: "NoLoad",
                                Conditions: [
                                    { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                    { FieldName: "UserName", Operation: "CONTAIN", ConditionValue: self.searchUserName(), Relationship: "AND" },
                                ]
                            }
                        };
                        Common.Utilities.ajax("api/User/GetUsers", JSON.stringify(criteria),
                            function (res) {
                                if (res.RecordCount > 0) {

                                    //自动添加行
                                    ko.utils.arrayForEach(res.data, function (item, index) {
                                        var newLine = self.UserListGridView.addRow({
                                            //Choosed: "Yes",
                                            OrganizationCode: item.OrganizationCode,
                                            OrganizationName: item.OrganizationName,
                                            UserId: item.UserId,
                                            UserName: item.UserName
                                        });
                                        //getUserAuth(newLine);
                                    });

                                }
                                else {
                                    app.message('无此用户');
                                }
                                app.loading(false);
                            },
                            function (err) {
                                app.message(err);
                            });
                    } catch (e) {
                        app.message(e);
                    }
                }
            }

            //菜单节点勾选事件
            {
                //设置
                self.collectionClickEvent = function (line, element) {
                    try {
                        self.isSave(true);
                        var el = $(element).parent().parent().parent().parent();
                        console.log(el);
                        setParentLevelSelectItem(el, line.isVisible());
                        setNextLevelSelectItem(line.children, line.isVisible());
                    }
                    catch (e) {
                        app.message(e);
                    }
                }

                //设置下级可选项
                var setNextLevelSelectItem = function (children, value) {
                    for (var i in children()) {
                        var item = children()[i];
                        item["isVisible"](value);
                        item["isNew"](value);
                        item["isDelete"](value);
                        item["isModify"](value);
                        item["isSearch"](value);
                        item["isPrint"](value);
                        item["isExport"](value);
                        item["isImport"](value);
                        if (item.children().length > 0) {
                            setNextLevelSelectItem(item.children, value);
                        }
                    }
                }

                self.menuClickEvent = function (line, element) {
                    try {
                        console.log("menuClickEvent");
                        self.isSave(true);
                        line["isNew"](line.isVisible());
                        line["isDelete"](line.isVisible());
                        line["isModify"](line.isVisible());
                        line["isSearch"](line.isVisible());
                        line["isPrint"](line.isVisible());
                        line["isExport"](line.isVisible());
                        line["isImport"](line.isVisible());
                        var el = $(element).parent().parent().parent().parent();
                        console.log(el);
                        setParentLevelSelectItem(el, line.isVisible());
                    }
                    catch (e) {
                        app.message(e);
                    }
                }

                var setParentLevelSelectItem = function (element, value) {
                    if (value === "No") return;
                    var parentElement = $(element);
                    console.log(parentElement);
                    var data = ko.dataFor(parentElement[0]);
                    if (data.hasOwnProperty("isVisible")) {
                        data["isVisible"](value);
                        data["isNew"](value);
                        data["isDelete"](value);
                        data["isModify"](value);
                        data["isSearch"](value);
                        data["isPrint"](value);
                        data["isExport"](value);
                        data["isImport"](value);
                        setParentLevelSelectItem(parentElement.parent().parent(), value);
                    }
                }
            }
            /*------------------------------------*/
        }
    });
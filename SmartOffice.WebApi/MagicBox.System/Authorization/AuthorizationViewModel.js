require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        //OrganizationModel: "MagicBox.System/Models/OrganizationModel",
        //MenuModel: "MagicBox.System/Models/MenuModel",
        //AuthorizationModel: "MagicBox.System/Models/AuthorizationModel",
        //AuthorizationMenuModel: "MagicBox.System/Models/AuthorizationMenuModel",
    },
});
define(['Enumerator', /*'OrganizationModel', 'MenuModel', 'AuthorizationModel', 'AuthorizationMenuModel',*/
    '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator/*, OrganizationModel, MenuModel, AuthorizationModel, AuthorizationMenuModel*/) {
        return function AuthorizationViewModel(app, options) {
            var self = this;

            self.myName = "AuthorizationInfo";

            self.modelId = options.modelId;

            //UI 组织结构与用户  model
            self.organizationUser = ko.observableArray();

            //UI菜单 model
            self.treeMenu = ko.observableArray();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    var flagUser = ko.observable(false);
                    /*------------------------------------*/
                    MagicBox.Tree.initializer("#" + self.modelId + "-AuthorizationUsertree");
                    //加载组织结构及用户
                    var criteria = {
                        type: "Search",
                        Parameter: {
                            LoadChildren: "NoLoad",
                            Conditions: [
                                { FieldName: "Activated", Operation: "EQUAL", ConditionValue: "Y", Relationship: "AND" },
                                { FieldName: "CompanyId", Operation: "EQUAL", ConditionValue: app.user.company() },
                            ],
                        },
                    };
                    Common.Utilities.ajax("api/Authorization/GetOrganizations", JSON.stringify(criteria), function (result) {
                        ko.mapping.fromJS(result, {}, self.organizationUser);
                        flagUser(true);
                    }, function (error) {
                        app.message(error);
                    });

                    var flagMenu = ko.observable(false);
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
                        if (flagUser() && flagMenu()) {
                            app.loading(false);
                        } else {
                            app.loading(true);
                        }
                    });

                }
                catch (e) {
                    app.message(e);
                }
            };

            self.currentSelectedUser = ko.observable(null);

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
                    var element = $("#" + self.modelId + "-AuthorizationUsertree .selectedItem");
                    var item = ko.dataFor(element[0]);
                    if (item === undefined && item.type() !== "User") {
                        app.message("请选择需要设置的用户！");
                        return;
                    }
                    var userId = item.code();
                    var obj = {
                        userId: item.code(),
                        userAuth: ko.toJS(self.treeMenu())
                    };
                    Common.Utilities.ajax("api/Authorization/Save", JSON.stringify(obj), function (res) {
                        self.currentSelectedUser(null);
                        self.isSave(false);
                        app.loading(false);
                    }, function (err) {
                        app.message(err);
                    });

                } catch (e) {
                    app.message(e);
                }
            }

            //用户节点勾选事件
            {
                self.userClickEvent = function (item) {
                    try {
                        self.currentSelectedUser(item.code());
                        app.loading(true);
                        Common.Utilities.ajax("api/Authorization/GetTreeUserAuthorization", item.code(), function (result) {
                            ko.mapping.fromJS(result, {}, self.treeMenu);
                            app.loading(false);
                        }, function (error) {
                            throw error;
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
                        setParentLevelSelectItem($(element).parent().parent().parent().parent().parent(), line.isVisible());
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
                        self.isSave(true);
                        line["isNew"](line.isVisible());
                        line["isDelete"](line.isVisible());
                        line["isModify"](line.isVisible());
                        line["isSearch"](line.isVisible());
                        line["isPrint"](line.isVisible());
                        line["isExport"](line.isVisible());
                        line["isImport"](line.isVisible());
                        setParentLevelSelectItem($(element).parent().parent().parent().parent().parent(), line.isVisible());
                    }
                    catch (e) {
                        app.message(e);
                    }
                }

                var setParentLevelSelectItem = function (element, value) {
                    var parentElement = $(element).parent().parent();
                    var data = ko.dataFor($(element).parent().parent()[0]);
                    if (data.hasOwnProperty("isVisible")) {
                        data["isVisible"](value);
                        data["isNew"](value);
                        data["isDelete"](value);
                        data["isModify"](value);
                        data["isSearch"](value);
                        data["isPrint"](value);
                        data["isExport"](value);
                        data["isImport"](value);
                        setParentLevelSelectItem(parentElement[0], value);
                    }
                }
            }
            /*------------------------------------*/
        }
    });
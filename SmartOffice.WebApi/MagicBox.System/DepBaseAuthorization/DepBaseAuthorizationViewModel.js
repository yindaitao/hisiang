require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        Enumerator: "Common/Enumerator",
        DepBaseAuthorizationModel: "MagicBox.System/Models/DepBaseAuthorizationModel"
    },
});
define(['Enumerator', 'DepBaseAuthorizationModel', '/components/MagicBox/tree/js/tree.js'],
    function (Enumerator, DepBaseAuthorizationModel) {
        var DepBaseAuthorizationViewModel = function (app, options) {
            var self = this;
            //记录参数options.Method对象
            self.isEdit = options.Method;

            //对象名称
            self.myName = "DepBaseAuthorizationInfo";

            //对象的唯一Id
            self.modelId = options.modelId;

            //业务Model
            var myModel = new DepBaseAuthorizationModel();

            //业务对象
            self.DepBaseAuthorization = new myModel.DepBaseAuthorization({});

            //有需要保存的数据
            self.isSave = myModel.Status;

            self.TreeView = new MagicBox.TreeSelect();

            self.TreeViewMenu = new MagicBox.TreeSelect();

            //ViewModel初始化
            self.initialize = function () {
                try {
                    /*上下结构*/
                    $('#' + self.modelId + 'Form .abcPanel').width(700).height(500).split({ orientation: 'horizontal', limit: 50, position: '70%' });

                    /*左右结构*/
                    $('#' + self.modelId + 'Form .abc').width(700).split({ orientation: 'vertical', limit: 100, position: '30%' });

                    /*注册元素变化*/
                    $('#' + self.modelId + ' .viewform-header').resize(function () {
                        console.log("执行了");
                        console.log("宽度：" + $('#' + self.modelId + 'Form .' + self.modelId + '-frame').width());
                        console.log("高度：" + $('#' + self.modelId + 'Form .' + self.modelId + '-frame').height());
                        $('#' + self.modelId + 'Form .abcPanel').width($('#' + self.modelId + 'Form').width()).height($('#' + self.modelId + 'Form .viewform-body').height()).split({ orientation: 'horizontal', limit: 50, position: '70%' });
                        $('#' + self.modelId + 'Form .abc').width($('#' + self.modelId + 'Form .viewform-body').width()).split({ orientation: 'vertical', limit: 100, position: '30%' });
                    });

                    self.RefreshTreeView();

                    app.loading(false);
                }
                catch (e) {
                    app.message(e);
                }
            };
            /*标记选中节点*/
            self.SelectDepNode = { Code: ko.observable(""), Name: ko.observable(""), Checked: ko.observable(null) };
            /*部门刷新*/
            self.RefreshTreeView = function () {
                app.loading(true);
                Common.Utilities.ajax("api/Organization/GetOrganizationTreeView", JSON.stringify(""), function (response) {
                    var reg = new RegExp("checked1", "g");
                    var newString = "checked";
                    var data = JSON.stringify(response).replace(reg, newString);
                    self.TreeView.initializer({
                        TreeId: self.modelId + "-ztreeselectOrg",
                        view: { selectedMulti: true },
                        check: {
                            enable: true, chkboxType: { "Y": "", "N": "" }
                        },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: JSON.parse(data),
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {
                                //self.TreeView.SetNodeSelected(treeNode, false, false);
                                //self.RefreshTreeViewMenu(treeNode.id);
                                self.SelectDepNode.Code("");
                                self.SelectDepNode.Name("");
                                self.SelectDepNode.Checked(null);
                                self.SelectDepNode.Code(treeNode.id);
                                self.SelectDepNode.Name(treeNode.name);
                                self.SelectDepNode.Checked(treeNode.checked);
                                self.RefreshTreeViewMenu(self.SelectDepNode.Code());
                            },
                            onCheck: function (event, treeId, treeNode) {
                                self.SelectDepNode.Code("");
                                self.SelectDepNode.Name("");
                                self.SelectDepNode.Checked(null);
                                self.SelectDepNode.Code(treeNode.id);
                                self.SelectDepNode.Name(treeNode.name);
                                self.SelectDepNode.Checked(treeNode.checked);
                                self.RefreshTreeViewMenu(self.SelectDepNode.Code());

                                /*清楚选中*/
                                self.SelectMenuNodes(null);
                            }
                        }
                    });
                    self.TreeView.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            self.Array = [];/*菜单数组*/
            self.SelectMenuNodes = ko.observableArray([]);/*菜单选中标记*/
            /*加载菜单Tree*/
            self.RefreshTreeViewMenu = function (DepCode) {
                app.loading(true);
                Common.Utilities.ajax("api/Menu/GetAllMenuTree", JSON.stringify(DepCode), function (response) {
                    var reg = new RegExp("checked1", "g");
                    var newString = "checked";
                    var data = JSON.stringify(response).replace(reg, newString);
                    self.Array = JSON.parse(data);
                    if (Common.Utilities.isEmpty(self.SelectDepNode.Checked())) {
                        toastr.warning("无选中任何节点");
                        return false;
                    }
                    if (!self.SelectDepNode.Checked()) {
                        self.SelectMenuNodes(null);
                        ko.utils.arrayForEach(self.Array, function (item, index) {
                            item.checked = false;
                        });
                    }
                    self.TreeViewMenu.initializer({
                        TreeId: self.modelId + "-ztreeselectMenu",
                        view: { selectedMulti: true },
                        check: { enable: true },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: self.Array,
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {
                                //self.TreeViewMenu.SetNodeSelected(treeNode, false, false);
                            },
                            onCheck: function (event, treeId, treeNode) {
                                self.SelectMenuNodes(null);
                                var arr = [];
                                ko.utils.arrayForEach(self.TreeViewMenu.getSelectedNodes(true), function (item, index) {

                                    arr.push({
                                        Code: ko.observable(item.id),
                                        Name: ko.observable(item.name)
                                    });
                                    self.SelectMenuNodes(arr);
                                });
                            },
                            beforeCheck: function (treeId, treeNode) {
                                if (!self.SelectDepNode.Checked()) {
                                    toastr.warning("部门未选中状态表示不分配默认菜单权限");
                                    return false;
                                }
                            }
                        }
                    });
                    self.TreeViewMenu.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            /*加载菜单Tree(不可选择)*/
            self.RefreshTreeViewMenuOnlyShow = function (DepCode) {
                app.loading(true);
                Common.Utilities.ajax("api/Menu/GetAllMenuTree", JSON.stringify(DepCode), function (response) {
                    var reg = new RegExp("checked1", "g");
                    var newString = "checked";
                    var data = JSON.stringify(response).replace(reg, newString);
                    self.Array = JSON.parse(data);
                    ko.utils.arrayForEach(self.Array, function (item, index) {
                        item.chkDisabled = true;
                    });
                    self.TreeViewMenu.initializer({
                        TreeId: self.modelId + "-ztreeselectMenu",
                        view: { selectedMulti: true },
                        check: { enable: true },
                        data: {
                            simpleData: { enable: true }
                        },
                        edit: { enable: false },
                        zNodes: self.Array,
                        callback: {
                            onClick: function (event, treeId, treeNode, clickFlag) {
                            },
                            onCheck: function (event, treeId, treeNode) {
                            },
                            beforeCheck: function (treeId, treeNode) {
                            }
                        }
                    });
                    self.TreeViewMenu.init();
                    app.loading(false);
                }, function (error) {
                    app.message(error);
                });
            };

            //关闭
            self.closing = function (data, event) {
                var args = {
                    modelId: self.modelId
                };
                if (self.isSave()) {
                    app.message("单据未保存，是否要关闭此单据？", "YesNo", function (result) {
                        if (result) {
                            app.DepBaseAuthorizationClose(args);
                        }
                    });
                }
                else {
                    app.DepBaseAuthorizationClose(args);
                }
            };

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
            };

            /*保存事件*/
            self.saveEvent = function () {
                if (Common.Utilities.isEmpty(self.SelectDepNode.Checked())) {
                    toastr.warning("无选中任何节点");
                    return false;
                }
                app.loading(true);
                CreateNewObject(myModel.DepBaseAuthorization, "", self.DepBaseAuthorization);
                self.DepBaseAuthorization.OrgCode(self.SelectDepNode.Code());
                self.DepBaseAuthorization.Code((new Date()).valueOf());
                self.DepBaseAuthorization.Name((new Date()).valueOf());
                if (!self.SelectDepNode.Checked()) {
                    self.DepBaseAuthorization.DepBaseAuthorizationMenus(null);
                } else {
                    self.DepBaseAuthorization.DepBaseAuthorizationMenus(null);
                    var arr = [];
                    ko.utils.arrayForEach(self.SelectMenuNodes(), function (item, index) {
                        var line = new myModel.DepBaseAuthorizationMenu({});
                        line.Code(self.DepBaseAuthorization.Code());
                        line.LineNum(parseInt(index + 1));
                        line.MenuCode(item.Code);
                        line.UIStatus("New");
                        arr.push(line);
                    });
                    self.DepBaseAuthorization.DepBaseAuthorizationMenus(arr);
                }

                Common.Utilities.ajax("api/DepBaseAuthorization/Save", ko.toJSON(self.DepBaseAuthorization),
                    //执行成功
                    function (response) {
                        if (response.RecordCount >= 1) {
                            toastr.success('保存成功!');
                            self.RefreshTreeView();
                            self.RefreshTreeViewMenuOnlyShow(self.SelectDepNode.Code());
                            app.loading(false);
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
            };
        };
        return DepBaseAuthorizationViewModel;
    });